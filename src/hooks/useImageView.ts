import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';

type Point = { x: number; y: number };
type View = Point & { scale: number };
const origin: View = { scale: 1, x: 0, y: 0 };
const clamp = (v: number, cap: number) => Math.max(-cap, Math.min(cap, v));
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

export function useImageView(images: number, start: number) {
  const [index, setIndex] = useState(start);
  const [view, setView] = useState(origin);
  const stage = useRef<HTMLButtonElement>(null);
  const fingers = useRef(new Map<number, Point>());
  const gesture = useRef({ x: 0, y: 0, dragged: false, canSwipe: true });

  function update(zoom: number, dx = 0, dy = 0, at?: Point) {
    const node = stage.current;
    const image = node?.querySelector('img');
    if (!node || !image?.naturalHeight) return;
    const bounds = node.getBoundingClientRect();
    const ratio = image.naturalWidth / image.naturalHeight;
    const width = Math.min(bounds.width, bounds.height * ratio);
    const ax = at ? at.x - bounds.left - bounds.width / 2 : 0;
    const ay = at ? at.y - bounds.top - bounds.height / 2 : 0;
    setView((old) => {
      const scale = Math.max(1, Math.min(old.scale * zoom, 4));
      if (scale === 1) return origin;
      // Preserve the point under the pinch while constraining the image to the stage.
      const x = ax + ((old.x - ax) * scale) / old.scale + dx;
      const y = ay + ((old.y - ay) * scale) / old.scale + dy;
      return {
        scale,
        x: clamp(x, Math.max(0, (width * scale - bounds.width) / 2)),
        y: clamp(y, Math.max(0, ((width * scale) / ratio - bounds.height) / 2)),
      };
    });
  }

  function change(step: number) {
    setIndex((current) => (current + step + images) % images);
    setView(origin);
  }

  function point(event: PointerEvent | MouseEvent) {
    return { x: event.clientX, y: event.clientY };
  }

  function begin(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0) return;
    const points = fingers.current;
    event.currentTarget.setPointerCapture(event.pointerId);
    if (!points.size) {
      gesture.current = { ...point(event), dragged: false, canSwipe: view.scale === 1 };
    } else {
      gesture.current.dragged = true;
      gesture.current.canSwipe = false;
    }
    points.set(event.pointerId, point(event));
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const points = fingers.current;
    const last = points.get(event.pointerId);
    if (!last) return;
    const here = point(event);
    const dx = here.x - last.x;
    const dy = here.y - last.y;
    if (distance(here, gesture.current) > 5) gesture.current.dragged = true;
    if (points.size === 2) {
      const other = [...points.values()].find((p) => p !== last)!;
      const mid = { x: (last.x + other.x) / 2, y: (last.y + other.y) / 2 };
      update(distance(here, other) / Math.max(1, distance(last, other)), dx / 2, dy / 2, mid);
    } else if (points.size === 1 && view.scale > 1) {
      update(1, dx, dy);
    }
    points.set(event.pointerId, here);
  }

  function release(event: PointerEvent<HTMLButtonElement>) {
    if (!fingers.current.delete(event.pointerId) || event.type === 'pointercancel') return;
    const start = gesture.current;
    const dx = event.clientX - start.x;
    if (start.canSwipe && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(event.clientY - start.y)) {
      start.dragged = true;
      change(dx > 0 ? -1 : 1);
    }
  }

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    if (event.detail && gesture.current.dragged) return;
    if (view.scale === 1) update(2.2, 0, 0, event.detail ? point(event) : undefined);
    else setView(origin);
  }

  useEffect(() => {
    const node = stage.current!;
    function wheel(event: WheelEvent) {
      if (event.ctrlKey) return;
      event.preventDefault();
      update(Math.exp(-event.deltaY * 0.002), 0, 0, { x: event.clientX, y: event.clientY });
    }
    function keyDown(event: KeyboardEvent) {
      if (event.metaKey || event.altKey || event.ctrlKey) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        const direction = event.key === 'ArrowRight' ? 1 : -1;
        if (event.shiftKey) update(1, -direction * 54);
        else change(direction);
      } else if (event.shiftKey && ['ArrowUp', 'ArrowDown'].includes(event.key)) {
        update(1, 0, event.key === 'ArrowUp' ? 54 : -54);
      } else if (event.key === '0') setView(origin);
      else if (event.key === '+' || event.key === '=' || event.key === '-')
        update(event.key === '-' ? 0.67 : 1.5);
      else return;
      event.preventDefault();
    }
    function reset() {
      setView(origin);
    }
    window.addEventListener('keydown', keyDown);
    window.addEventListener('resize', reset);
    node.addEventListener('wheel', wheel, { passive: false });
    return () => {
      node.removeEventListener('wheel', wheel);
      window.removeEventListener('keydown', keyDown);
      window.removeEventListener('resize', reset);
    };
  }, [images]);

  return {
    index,
    change,
    view,
    zoom: (factor: number) => update(factor),
    reset: () => setView(origin),
    pan: {
      ref: stage,
      onClick: toggle,
      onPointerDown: begin,
      onPointerMove: move,
      onPointerUp: release,
      onPointerCancel: release,
    },
  };
}
