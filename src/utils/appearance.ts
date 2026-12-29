import type { CSSProperties } from 'react';
import type { Theme } from '@/data/profile';

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

function luminance(channels: number[]) {
  const [r, g, b] = channels.map((value) => {
    const s = value / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export const onAccent = (color: string) => (luminance(rgb(color)) > 0.179 ? '#000' : '#fff');

// Keep the chosen swatch for artwork, but adjust small text to maintain contrast.
export function palette(accent: string, theme: Theme) {
  const ink = rgb(theme === 'dark' ? '#F7F6F2' : '#171717');
  const page = luminance(rgb(theme === 'dark' ? '#232323' : '#F7F6F2'));
  let text = rgb(accent);
  const brightness = luminance(text);
  for (let i = 0; i < 12; i++) {
    const color = luminance(text);
    if ((Math.max(page, color) + 0.05) / (Math.min(page, color) + 0.05) >= 4.5) break;
    text = text.map((v, j) => Math.round(0.9 * v + 0.1 * ink[j]));
  }
  return {
    '--accent': accent,
    '--accent-ink': `rgb(${text.join(' ')})`,
    '--on-accent': onAccent(accent),
    '--mark-light': brightness > 0.27 ? '#171717' : accent,
    '--mark-dark': brightness < 0.14 ? '#f7f6f2' : accent,
  } as CSSProperties;
}

export function isWebAddress(text: string) {
  try {
    return ['https:', 'http:'].includes(new URL(text).protocol);
  } catch {
    return false;
  }
}

export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const padded = (value: number) => String(value).padStart(2, '0');
export const formatDate = (date: string) =>
  new Date(`${date}T12:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
