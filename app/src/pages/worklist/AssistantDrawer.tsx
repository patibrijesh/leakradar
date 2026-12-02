import { useRef, useState, type FormEvent } from 'react';
import { completeChat, type ChatMessage } from '../../lib/assistantClient';
import { ASSISTANT_MAX_TOKENS, ASSISTANT_MODEL, assistantSystemPrompt, buildAssistantTools } from '../../lib/assistantTools';
import './AssistantDrawer.css';

export interface AssistantDrawerProps {
  open: boolean;
  onClose: () => void;
  /** Currently selected lead id (used in a suggested prompt and the system prompt). */
  sel: string | null;
  getStatus: () => Record<string, string>;
  select: (id: string) => void;
}

/** Right-side chat drawer. The assistant reads leads, isolation plans, pipe history and crews via tools. */
export function AssistantDrawer({ open, onClose, sel, getStatus, select }: AssistantDrawerProps) {
  const [msgs, setMsgs] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [tool, setTool] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const busyRef = useRef(false);

  const ask = async (raw: string) => {
    const text = (raw || '').trim();
    if (!text || busyRef.current) return;
    const next: ChatMessage[] = [...msgs, { role: 'user', content: text }];
    busyRef.current = true;
    setMsgs(next);
    setInput('');
    setBusy(true);
    setTool('');
    const tools = buildAssistantTools({ getStatus, select, setToolLabel: setTool });
    let reply: string;
    try {
      const out = await completeChat({
        model: ASSISTANT_MODEL,
        max_tokens: ASSISTANT_MAX_TOKENS,
        tools,
        system: assistantSystemPrompt(sel),
        messages: next.map((m) => ({ role: m.role, content: m.content })),
      });
      reply = out || 'No answer.';
    } catch {
      reply = 'The assistant is unavailable right now. Try again in a minute.';
    }
    busyRef.current = false;
    setMsgs([...next, { role: 'assistant', content: reply }]);
    setBusy(false);
    setTimeout(() => {
      const el = scrollRef.current;
      if (el) el.scrollTop = el.scrollHeight;
    }, 30);
  };

  const suggest = [
    'Which lead should the first crew go to, and why?',
    'What do we need to shut off for ' + (sel || 'LR-2417') + '?',
    'Which open leads affect critical customers?',
    'How did satellite flags perform this month?',
  ];

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void ask(input);
  };

  return (
    <aside className="wl-ai" style={{ transform: open ? 'translateX(0)' : 'translateX(105%)' }}>
      <div className="wl-ai__head">
        <div className="wl-ai__icon">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
          </svg>
        </div>
        <div className="wl-ai__title">
          <span className="wl-ai__name">Leak assistant</span>
          <span className="wl-ai__sub">Reads leads, isolation plans, pipe history and crews</span>
        </div>
        <button type="button" onClick={onClose} aria-label="Close assistant" className="wl-ai__close">
          ×
        </button>
      </div>
      <div ref={scrollRef} className="wl-ai__scroll">
        {!msgs.length && (
          <div className="wl-ai__empty">
            <span className="wl-ai__intro">Ask about any lead, pipe or crew. The assistant can also select a lead on the map for you.</span>
            {suggest.map((t) => (
              <button key={t} type="button" onClick={() => void ask(t)} className="wl-ai__suggest">
                {t}
              </button>
            ))}
          </div>
        )}
        {msgs.map((m, i) => (
          <div key={i} className={'wl-ai__msg' + (m.role === 'user' ? ' is-user' : '')}>
            <div className="wl-ai__bubble">{m.content}</div>
          </div>
        ))}
        {busy && <span className="wl-ai__busy">{tool || 'Thinking…'}</span>}
      </div>
      <form onSubmit={onSubmit} className="wl-ai__form">
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about LR-2417, valves, crews…" className="wl-ai__input" />
        <button type="submit" className="wl-ai__send">
          Send
        </button>
      </form>
    </aside>
  );
}
