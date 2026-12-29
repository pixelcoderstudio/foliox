import {
  defaultProfile,
  socialNetworks,
  type Profile,
  type PortraitSettings,
  type Theme,
} from '@/data/profile';
import { projects } from '@/data/projects';
import { articles } from '@/data/articles';
import { skills } from '@/data/career';
import type { SampleEdits } from '@/context/PortfolioContext';
import { emailPattern, isWebAddress } from './appearance';

export type Settings = { profile: Profile; theme: Theme; edits: SampleEdits; featured: string[] };
export const settingsFormat = 'foliox-settings-1';
export const accentPattern = /^#[0-9a-f]{6}$/i;
export const textLimits = {
  name: 38,
  title: 56,
  location: 40,
  headline: 78,
  bio: 260,
  email: 100,
  linkedin: 250,
  instagram: 250,
  dribbble: 250,
};
export type TextKey = keyof typeof textLimits;
export type Messages = Partial<Record<keyof Profile, string>>;

export function validateProfile(draft: Profile) {
  const errors: Messages = {};
  for (const key of ['name', 'title', 'location', 'headline', 'bio'] as const) {
    if (!draft[key].trim()) errors[key] = 'This field is required.';
  }
  if (!emailPattern.test(draft.email.trim())) errors.email = 'Enter a valid email address.';
  if (!accentPattern.test(draft.accent)) errors.accent = 'Use a six-digit hex colour, such as #465BFF.';
  for (const key of socialNetworks) {
    if (draft[key].trim() && !isWebAddress(draft[key]))
      errors[key] = 'Enter an http:// or https:// address, or leave blank.';
  }
  return errors;
}

function check(condition: unknown): asserts condition {
  if (!condition) throw new Error('Invalid FolioX settings.');
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function inRange(value: unknown, min: number, max: number): value is number {
  return typeof value === 'number' && value >= min && value <= max;
}

function parsePortrait(value: unknown): PortraitSettings | null {
  if (value === null) return null;
  check(isRecord(value));
  const { src, x, y, zoom } = value;
  check(
    typeof src === 'string' &&
      src.length <= 900000 &&
      /^data:image\/(png|jpeg|webp);base64,[a-z0-9+/]+=*$/i.test(src),
  );
  check(inRange(x, 0, 100) && inRange(y, 0, 100) && inRange(zoom, 1, 3));
  return { src, x, y, zoom };
}

// Only restore fields this template understands. Never resolve remote image URLs from a file.
export function parseProfile(value: unknown): Profile {
  check(isRecord(value));
  const result = { ...defaultProfile };
  for (const key of Object.keys(textLimits) as TextKey[]) {
    const text = value[key];
    check(typeof text === 'string' && text.length <= textLimits[key]);
    result[key] = text.trim();
  }
  for (const key of ['available', 'orbit', 'monochrome'] as const) {
    check(typeof value[key] === 'boolean');
    result[key] = value[key];
  }
  const accent = value.accent;
  check(typeof accent === 'string');
  result.accent = accent;
  result.portrait = parsePortrait(value.portrait);
  check(!Object.keys(validateProfile(result)).length);
  return result;
}

export function parseEdits(value: unknown): SampleEdits {
  check(isRecord(value));
  const { clients, dates, levels } = value;
  check(isRecord(clients) && isRecord(dates) && isRecord(levels));
  const result: SampleEdits = { clients: {}, dates: {}, levels: {} };
  for (const { slug } of projects) {
    const name = clients[slug];
    if (name === undefined) continue;
    check(typeof name === 'string' && name.length <= 64);
    result.clients[slug] = name.trim();
  }
  for (const { slug } of articles) {
    const date = dates[slug];
    if (date === undefined || date === '') continue;
    check(
      typeof date === 'string' &&
        /^\d{4}-\d{2}-\d{2}$/.test(date) &&
        Number.isFinite(Date.parse(date)) &&
        new Date(date).toISOString().startsWith(date),
    );
    result.dates[slug] = date;
  }
  for (const { name } of skills.flatMap((s) => s.items)) {
    const level = levels[name];
    if (level === undefined) continue;
    check(inRange(level, 0, 100) && Number.isInteger(level));
    result.levels[name] = level;
  }
  return result;
}

export async function readSettings(file: File): Promise<Settings> {
  check(file.size <= 1200000);
  const raw: unknown = JSON.parse(await file.text());
  check(isRecord(raw) && raw.format === settingsFormat);
  const { featured, theme } = raw;
  check(theme === 'dark' || theme === 'light');
  check(
    Array.isArray(featured) &&
      featured.length <= projects.length &&
      featured.every((slug) => projects.some((p) => p.slug === slug)),
  );
  const profile = parseProfile(raw.profile);
  const edits = parseEdits(raw.edits);
  if (profile.portrait) {
    const image = new Image();
    image.src = profile.portrait.src;
    await image.decode();
    check(Math.max(image.naturalWidth, image.naturalHeight) <= 1600);
  }
  return { profile, edits, theme, featured: [...new Set(featured)] };
}
