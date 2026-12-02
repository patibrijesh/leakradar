import type { RefObject } from 'react';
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
}

/** 3D twin view: full map with the layer panel (top left) and zoom / north controls (top right). */
export function TwinView({ visible, mapRef, layers, onToggleLayer, onZoomIn, onZoomOut, onNorth }: TwinViewProps) {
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
