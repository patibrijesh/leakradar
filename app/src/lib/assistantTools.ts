// Tools the Leak assistant can call. They run against the app's local data (LRData + lrOps),
// exactly as in the prototype (Leak Radar Twin.dc.html → askAi).
import * as LROps from '../data/lrOps';
import { PRECISION_LABEL, dmaBalances, leadExtra, plasticOf, stageOf } from '../data/lrOpsExtra';
import { LRData } from './lrData';
import type { Lead } from './types';

export interface AssistantTool {
  name: string;
  description: string;
  input_schema: { type: 'object'; properties: Record<string, { type: string }>; required?: string[] };
  run: (input: Record<string, unknown>) => Promise<string>;
}

export interface AssistantToolContext {
  /** Decision status per lead id ('crew' | 'watch' | 'dismiss'); absent = open. */
  getStatus: () => Record<string, string>;
  /** Selects a lead in the UI (map + detail panel). */
  select: (id: string) => void;
  /** Shows a progress label in the drawer while a tool runs. */
  setToolLabel: (label: string) => void;
}

/** Model ID for the assistant, set with VITE_ASSISTANT_MODEL. */
export const ASSISTANT_MODEL: string = import.meta.env.VITE_ASSISTANT_MODEL ?? '';
export const ASSISTANT_MAX_TOKENS = 700;

export const assistantSystemPrompt = (sel: string | null): string =>
  'You are the assistant inside Leak Radar, a leakage operations tool for a UK water company (Kennington, London; network data is simulated). Users are leakage specialists. Use tools to look up facts; never invent IDs or numbers. Answer in plain British English, short: 2–6 sentences or a short list. Use lead IDs like LR-2417. When recommending a lead, call select_lead. ' +
  (sel ? 'The user currently has ' + sel + ' selected.' : '');

export const findLead = (id: unknown): Lead | undefined => LRData.leads.find((l) => l.id.toUpperCase() === String(id).toUpperCase());

/** Everything the assistant may need to know about one lead. */
export function leadContext(l: Lead, status: Record<string, string>) {
  const ph = LROps.pipeHistory(l);
  return {
    id: l.id,
    score: l.score,
    dma: l.dma,
    street: l.street,
    pipe: l.pipe,
    sources: l.src,
    reason: l.reason,
    evidence: l.ev.map((e) => e[0] + ': ' + e[1] + ' (+' + e[2] + ')'),
    pressureFit: l.fit,
    burstRisk: l.burst,
    nearestLogger: l.logger,
    status: status[l.id] || 'open',
    stage: stageOf(l.id, status[l.id]),
    estimatedLossLs: leadExtra(l.id).loss,
    locatedTo: PRECISION_LABEL[leadExtra(l.id).precision],
    howLocated: leadExtra(l.id).how,
    side: leadExtra(l.id).side === 'customer' ? 'customer-side supply pipe (send customer letter, not a mains crew)' : 'network main',
    plasticMain: plasticOf(l.pipe) ? plasticOf(l.pipe) + ' main: acoustic detection weak' : null,
    firstSeenHoursAgo: LROps.firstSeenH[l.id],
    isolation: l.iso
      ? {
          valvesToShut: l.iso.valves.map((v) => v.id + ' (' + v.d + ' m)'),
          propertiesOff: l.iso.props,
          smartMeters: l.iso.smart,
          criticalCustomers: l.iso.critical.map((c) => c.label),
        }
      : null,
    pipeHistory: { ageYears: ph.age, material: ph.mat, lengthM: ph.length, bursts: ph.bursts.map((b) => b.date + ' ' + b.type + ' – ' + b.fix) },
  };
}

export function buildAssistantTools(ctx: AssistantToolContext): AssistantTool[] {
  const D = LRData;
  return [
    {
      name: 'list_leads',
      description: 'List all current leak leads with id, score, DMA, street, sources, status, stage (Area flagged → Section found → Pinpointed → Crew sent → Fixed) and estimated loss in l/s.',
      input_schema: { type: 'object', properties: {} },
      run: async () => {
        ctx.setToolLabel('Reading worklist…');
        const status = ctx.getStatus();
        return JSON.stringify(
          D.leads.map((l) => ({
            id: l.id,
            score: l.score,
            dma: l.dma,
            street: l.street,
            sources: l.src,
            status: status[l.id] || 'open',
            stage: stageOf(l.id, status[l.id]),
            estimatedLossLs: leadExtra(l.id).loss,
            side: leadExtra(l.id).side,
            pipe: l.pipe,
          })),
        );
      },
    },
    {
      name: 'get_lead',
      description: 'Full detail for one lead: evidence, isolation plan, critical customers, pipe history.',
      input_schema: { type: 'object', properties: { id: { type: 'string' } }, required: ['id'] },
      run: async ({ id }) => {
        ctx.setToolLabel('Reading ' + id + '…');
        const l = findLead(id);
        return l ? JSON.stringify(leadContext(l, ctx.getStatus())) : 'Not found';
      },
    },
    {
      name: 'select_lead',
      description: 'Select a lead in the UI so the user sees it on the map and in the detail panel.',
      input_schema: { type: 'object', properties: { id: { type: 'string' } }, required: ['id'] },
      run: async ({ id }) => {
        const l = findLead(id);
        if (!l) return 'Not found';
        ctx.select(l.id);
        return 'Selected ' + l.id;
      },
    },
    {
      name: 'list_crews',
      description: 'Field crews with status, location, current job and skills.',
      input_schema: { type: 'object', properties: {} },
      run: async () => {
        ctx.setToolLabel('Checking crews…');
        return JSON.stringify(LROps.crews);
      },
    },
    {
      name: 'dma_water_balance',
      description: 'Per-DMA water balance from last night: minimum night flow, legitimate night use, estimated leakage vs baseline (l/s), when the rise began, inlet flow now and open leads.',
      input_schema: { type: 'object', properties: {} },
      run: async () => {
        ctx.setToolLabel('Reading DMA night flows…');
        return JSON.stringify(
          dmaBalances().map((b) => ({
            dma: b.name,
            id: b.id,
            minNightFlowLs: b.mnf,
            legitimateNightUseLs: b.legit,
            leakageLs: b.leakage,
            baselineLs: b.base,
            risePct: Math.round(b.rise * 100),
            riseBegan: b.nights[b.riseAt].date,
            inletFlowNowLs: b.flowNow,
            leads: b.leads,
          })),
        );
      },
    },
    {
      name: 'weekly_stats',
      description: 'Weekly detection and confirmation stats, by source and by DMA.',
      input_schema: { type: 'object', properties: {} },
      run: async () => JSON.stringify({ weeks: LROps.weeks, bySource: LROps.bySource, byDma: LROps.byDma }),
    },
  ];
}
