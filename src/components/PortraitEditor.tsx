import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { Check, Crop, ImageUp, RotateCcw } from 'lucide-react';
import type { PortraitSettings, Profile } from '@/data/profile';
import { center, readPortrait } from '@/utils/portrait';
import { Modal } from './Modal';
import { PortraitImage } from './PortraitImage';
import { Photo } from './Elements';

type FrameProps = {
  initial: PortraitSettings;
  monochrome: boolean;
  close: () => void;
  apply: (settings: PortraitSettings) => void;
};

function PortraitFrame({ initial, monochrome, close, apply }: FrameProps) {
  const [crop, setCrop] = useState(initial);
  const [dragging, setDragging] = useState(false);
  const start = useRef({ left: 0, top: 0, x: initial.x, y: initial.y });
  const fit = (percent: number) => Math.min(100, Math.max(0, percent));

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    start.current = { left: event.clientX, top: event.clientY, x: crop.x, y: crop.y };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const frame = event.currentTarget;
    if (!frame.hasPointerCapture(event.pointerId) || !event.isPrimary) return;
    const img = frame.querySelector('img')!;
    if (!img.naturalWidth || !img.naturalHeight) return;
    const size = frame.clientWidth;
    const factor = (size * crop.zoom) / Math.min(img.naturalWidth, img.naturalHeight);
    const extraX = img.naturalWidth * factor - size;
    const extraY = img.naturalHeight * factor - size;
    const { x, y, left, top } = start.current;
    setCrop({
      ...crop,
      x: extraX > 1 ? fit(x - (100 * (event.clientX - left)) / extraX) : 50,
      y: extraY > 1 ? fit(y - (100 * (event.clientY - top)) / extraY) : 50,
    });
  }

  function adjust(event: KeyboardEvent<HTMLDivElement>) {
    const { key } = event;
    if (!['ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight'].includes(key)) return;
    event.preventDefault();
    const step = event.shiftKey ? 10 : 2;
    const dx = key === 'ArrowLeft' ? -step : key === 'ArrowRight' ? step : 0;
    const dy = key === 'ArrowUp' ? -step : key === 'ArrowDown' ? step : 0;
    setCrop({ ...crop, x: fit(crop.x + dx), y: fit(crop.y + dy) });
  }

  return (
    <Modal label="Frame portrait" onClose={close} className="frame-dialog">
      <h2 className="subheading">Frame portrait</h2>
      <p id="crop-instructions" className="body-copy">
        Zoom in, then drag or use the arrow keys to position the photo.
      </p>
      <div
        role="group"
        aria-label="Photo position"
        aria-describedby="crop-instructions"
        tabIndex={0}
        className="crop-stage"
        data-dragging={dragging}
        onPointerDown={startDrag}
        onPointerMove={move}
        onLostPointerCapture={() => setDragging(false)}
        onKeyDown={adjust}
      >
        <PortraitImage art={crop} alt="Portrait crop preview" monochrome={monochrome} />
      </div>
      <label className="crop-zoom">
        Zoom
        <input
          type="range"
          min={1}
          max={3}
          step={0.05}
          aria-label="Portrait zoom"
          value={crop.zoom}
          onChange={(e) => setCrop({ ...crop, zoom: e.target.valueAsNumber })}
        />
        <span>{Math.round(crop.zoom * 100)}%</span>
      </label>
      <div className="form-actions">
        <button type="button" className="action" onClick={() => apply(crop)}>
          Use portrait <Check />
        </button>
        <button type="button" className="compact-button" onClick={() => setCrop({ ...crop, ...center })}>
          <RotateCcw size={16} />
          Reset crop
        </button>
      </div>
    </Modal>
  );
}

type EditorProps = { draft: Profile; update: <K extends keyof Profile>(key: K, value: Profile[K]) => void };

export default function PortraitEditor({ draft, update }: EditorProps) {
  const input = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<PortraitSettings | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function choose(file?: File) {
    if (!file || busy) return;
    setError('');
    setBusy(true);
    try {
      setPending(await readPortrait(file));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'The photo could not be read.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <fieldset className="portrait-editor">
      <legend className="subheading">Hero portrait</legend>
      <div
        className="portrait-chooser"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          void choose(e.dataTransfer.files[0]);
        }}
      >
        <div className="portrait-sample">
          {draft.portrait ? (
            <PortraitImage art={draft.portrait} alt="Your portrait" monochrome={draft.monochrome} />
          ) : (
            <Photo image="portrait" />
          )}
        </div>
        <div>
          <input
            hidden
            ref={input}
            type="file"
            aria-label="Portrait image"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => {
              void choose(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            className="compact-button"
            disabled={busy}
            onClick={() => input.current?.click()}
          >
            <ImageUp size={18} />
            {busy ? 'Preparing image' : draft.portrait ? 'Replace portrait' : 'Upload portrait'}
          </button>
          <p className="sample-note">JPEG, PNG or WebP up to 12 MB. Your photo stays in this browser.</p>
        </div>
      </div>
      {error && (
        <p role="alert" className="portrait-error">
          {error}
        </p>
      )}
      {draft.portrait && (
        <div className="flex items-center gap-6 flex-wrap">
          <button type="button" className="compact-button" onClick={() => setPending(draft.portrait)}>
            <Crop size={16} />
            Adjust crop
          </button>
          <button
            type="button"
            className="compact-button"
            onClick={() => {
              setError('');
              update('portrait', null);
            }}
          >
            <RotateCcw size={15} />
            Use demo portrait
          </button>
        </div>
      )}
      <div className="portrait-options">
        <label>
          <input type="checkbox" checked={draft.orbit} onChange={(e) => update('orbit', e.target.checked)} />
          Ink orbit
        </label>
        {draft.portrait && (
          <label>
            <input
              type="checkbox"
              checked={draft.monochrome}
              onChange={(e) => update('monochrome', e.target.checked)}
            />
            Black and white
          </label>
        )}
      </div>
      {pending && (
        <PortraitFrame
          initial={pending}
          monochrome={draft.monochrome}
          close={() => setPending(null)}
          apply={(settings) => {
            update('portrait', settings);
            setPending(null);
          }}
        />
      )}
    </fieldset>
  );
}
