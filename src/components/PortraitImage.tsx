import type { PortraitSettings } from '@/data/profile';

type Props = { art: PortraitSettings; alt: string; monochrome: boolean };

export function PortraitImage({ art, alt, monochrome }: Props) {
  const focalPoint = `${art.x}% ${art.y}%`;
  return (
    <img
      src={art.src}
      alt={alt}
      draggable={false}
      className={monochrome ? 'mono' : ''}
      style={{ objectPosition: focalPoint, transformOrigin: focalPoint, scale: String(art.zoom) }}
    />
  );
}
