import { useEffect, useRef, useState, type DragEvent } from 'react';
import './ImageSlot.css';

/** Raster formats only (same list as the design tool's <image-slot>). */
const ACCEPT = ['image/png', 'image/jpeg', 'image/webp', 'image/avif'];

export interface ImageSlotProps {
  id?: string;
  /** 'rect' | 'rounded' | 'circle' | 'pill' (default 'rounded'). */
  shape?: 'rect' | 'rounded' | 'circle' | 'pill';
  /** Corner radius in px for 'rounded' (default 12). */
  radius?: number;
  /** Empty-state caption (default 'Drop an image'). */
  placeholder?: string;
  /** Called with the chosen file (or null when removed). */
  onChange?: (file: File | null) => void;
}

/**
 * User-fillable image slot: click or drop a local image to preview it, Replace / Remove on hover.
 * Recreates the empty-state look of the design tool's <image-slot>. The image is kept in
 * component state only (no persistence backend).
 */
export function ImageSlot({ id, shape = 'rounded', radius = 12, placeholder = 'Drop an image', onChange }: ImageSlotProps) {
  const [url, setUrl] = useState<string | null>(null);
  const [over, setOver] = useState(false);
  const [err, setErr] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const depth = useRef(0);

  // Release the object URL when it is replaced or the slot unmounts.
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  const br = shape === 'circle' ? '50%' : shape === 'pill' ? '9999px' : shape === 'rounded' ? radius + 'px' : '';

  const take = (file: File | undefined) => {
    if (!file) return;
    if (!ACCEPT.includes(file.type)) {
      setErr('Use a PNG, JPEG, WebP or AVIF image');
      return;
    }
    setErr('');
    setUrl(URL.createObjectURL(file));
    onChange?.(file);
  };
  const browse = () => input.current?.click();
  const remove = () => {
    setUrl(null);
    setErr('');
    onChange?.(null);
  };

  const onDragEnter = (e: DragEvent) => {
    if (!e.dataTransfer.types.includes('Files')) return;
    e.preventDefault();
    depth.current++;
    setOver(true);
  };
  const onDragOver = (e: DragEvent) => {
    if (!e.dataTransfer.types.includes('Files')) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };
  const onDragLeave = () => {
    depth.current = Math.max(0, depth.current - 1);
    if (!depth.current) setOver(false);
  };
  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    depth.current = 0;
    setOver(false);
    take(e.dataTransfer.files[0]);
  };

  return (
    <div
      id={id}
      className={'lr-islot' + (url ? ' is-filled' : '') + (over ? ' is-over' : '')}
      onDragEnter={onDragEnter}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <div className="lr-islot__frame" style={{ borderRadius: br }}>
        {url ? (
          <img className="lr-islot__img" src={url} alt={placeholder} draggable={false} />
        ) : (
          <div
            className="lr-islot__empty"
            role="button"
            tabIndex={0}
            aria-label={placeholder + ': choose an image'}
            onClick={browse}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                browse();
              }
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="m21 15-5-5L5 21" />
            </svg>
            <div className="lr-islot__cap">{placeholder}</div>
          </div>
        )}
        <div className="lr-islot__ring" style={{ borderRadius: br }} />
        {err && <div className="lr-islot__err">{err}</div>}
      </div>
      {url && (
        <div className="lr-islot__ctl">
          <button type="button" title="Replace image" onClick={browse}>
            Replace
          </button>
          <button type="button" title="Remove image" onClick={remove}>
            Remove
          </button>
        </div>
      )}
      <input
        ref={input}
        type="file"
        accept={ACCEPT.join(',')}
        hidden
        onChange={(e) => {
          take(e.target.files?.[0]);
          e.target.value = '';
        }}
      />
    </div>
  );
}
