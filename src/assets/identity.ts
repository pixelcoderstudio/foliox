import { defaultProfile } from '@/data/profile';
import { onAccent } from '@/utils/appearance';

// A single outline for the wordmark, tab, pinned shortcut and printed CV.
export const xPath =
  'M0 0H32Q36 19 50 35Q64 19 68 0H100Q93 30 68 50Q93 70 100 100H68Q64 81 50 65Q36 81 32 100H0Q7 70 32 50Q7 30 0 0Z';

type Icon = 'tab' | 'touch' | 'maskable' | 'pinned';

export function faviconSVG(accent: string, kind: Icon = 'tab') {
  const color = /^#[\da-f]{6}$/i.test(accent) ? accent : defaultProfile.accent;
  // Leave the maskable mark inside the central 80% diameter safe circle.
  const size = { tab: 75, touch: 65, maskable: 55, pinned: 100 }[kind];
  const gap = (100 - size) / 2;
  const background =
    kind === 'pinned'
      ? ''
      : `\n  <rect width="100" height="100" rx="${kind === 'tab' ? 22 : 0}" fill="${color}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <title>FolioX</title>${background}
  <path fill="${kind === 'pinned' ? '#000' : onAccent(color)}" transform="translate(${gap} ${gap}) scale(${size / 100})" d="${xPath}"/>
</svg>`;
}

export const faviconURL = (accent: string) => `data:image/svg+xml,${encodeURIComponent(faviconSVG(accent))}`;
