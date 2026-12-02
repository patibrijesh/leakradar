import type { RefObject } from 'react';
import { BURIED, mainCover } from '../../data/lrOpsExtra';
import type { Lead } from '../../lib/types';
import { LAYERS, type TwinLayer } from './constants';
import './TwinView.css';

export interface TwinViewProps {
  visible: boolean;
  mapRef: RefObject<HTMLDivElement | null>;
  layers: Record<TwinLayer, boolean>;
  onToggleLayer: (k: TwinLayer) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onNorth: () => void;
  /** Cutaway of a pinpointed lead: show the dig-stage buried services legend. */
  dig?: Lead | null;
  /** Cutaway of a lead not yet pinpointed: explain why services are not shown. */
  digHint?: string | null;
}

/** 3D twin view: full map with the layer panel (top left) and zoom / north controls (top right). */
export function TwinView({ visible, mapRef, layers, onToggleLayer, onZoomIn, onZoomOut, onNorth, dig, digHint }: TwinViewProps) {
  return (
    <div className="wl-twin" style={{ display: visible ? 'block' : 'none' }}>
      <div ref={mapRef} className="wl-twin__map" />
      <div className="wl-twin__layers">
        <span className="wl-twin__layers-title">Layers</span>
        {LAYERS.map(([k, lab]) => {
          const on = layers[k];
          return (
            <button key={k} type="button" onClick={() => onToggleLayer(k)} className="wl-twin__layer">
              <span className="wl-twin__box" style={{ background: on ? '#2563eb' : '#ffffff', border: '1px solid ' + (on ? '#2563eb' : '#cbd5e1') }}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12l5 5 9-10" />
                </svg>
              </span>
              {lab}
            </button>
          );
        })}
      </div>
      {dig && (
        <div className="wl-dig" role="region" aria-label="Buried services at the dig point">
          <span className="wl-twin__layers-title">Dig point · {dig.id}</span>
          <div className="wl-dig__row">
            <span className="wl-dig__sw" style={{ background: '#1d4ed8' }} />
            <span className="wl-dig__k">Water main</span>
            <span className="wl-dig__d">{dig.pipe.split(' · ')[0]}</span>
            <span className="wl-dig__m">{mainCover(dig.pipe).toFixed(2)} m</span>
          </div>
          {BURIED.map((b) => (
            <div key={b.k} className="wl-dig__row">
              <span className="wl-dig__sw" style={{ background: b.color }} />
              <span className="wl-dig__k">{b.label}</span>
              <span className="wl-dig__d">{b.detail}</span>
              <span className="wl-dig__m">{b.depth.toFixed(2)} m</span>
            </div>
          ))}
          <span className="wl-dig__cap">Depth to crown below road surface. Vertical scale ×9.</span>
          <span className="wl-dig__note">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v.01M11 12h1v5h1" />
            </svg>
            Simulated — real source: National Underground Asset Register (NUAR)
          </span>
        </div>
      )}
      {!dig && digHint && (
        <div className="wl-dig wl-dig--hint" role="note">
          {digHint}
        </div>
      )}
      <div className="wl-twin__zoom">
        <button type="button" onClick={onZoomIn} className="wl-twin__zbtn">
          +
        </button>
        <button type="button" onClick={onZoomOut} className="wl-twin__zbtn wl-twin__zbtn--sep">
          −
        </button>
        <button type="button" onClick={onNorth} className="wl-twin__zbtn wl-twin__zbtn--sep wl-twin__zbtn--n">
          N
        </button>
      </div>
    </div>
  );
}
