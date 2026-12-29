import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from 'react';
import { defaultProfile, type Profile, type Theme } from '@/data/profile';
import { initialFeatured, projects } from '@/data/projects';
import { readLocal, saveLocal } from '@/utils/storage';
import { palette } from '@/utils/appearance';
import { parseEdits, parseProfile } from '@/utils/settings';
import { faviconURL } from '@/assets/identity';
import { useTheme } from './ThemeContext';
import { useToast } from './ToastContext';

export type SampleEdits = {
  clients: Record<string, string>;
  dates: Record<string, string>;
  levels: Record<string, number>;
};
const emptyEdits: SampleEdits = { clients: {}, dates: {}, levels: {} };

type Portfolio = {
  profile: Profile;
  edits: SampleEdits;
  featured: string[];
  favorites: string[];
  toggleProject: (group: 'featured' | 'favorites', slug: string) => void;
  saveChanges: (profile: Profile, theme: Theme, edits: SampleEdits, selected: string[]) => void;
  reset: () => void;
};
const PortfolioContext = createContext<Portfolio | null>(null);
export const usePortfolio = () => useContext(PortfolioContext)!;

function projectList(key: string, defaults: string[]) {
  const list = readLocal(key, defaults);
  return Array.isArray(list)
    ? [...new Set(list.filter((slug) => projects.some((p) => p.slug === slug)))]
    : defaults;
}

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const { theme, setTheme } = useTheme();
  const notify = useToast();
  const [profile, setProfile] = useState(() => {
    try {
      return parseProfile({ ...defaultProfile, ...readLocal('profile', {}) });
    } catch {
      return defaultProfile;
    }
  });
  const [edits, setEdits] = useState(() => {
    try {
      return parseEdits({ ...emptyEdits, ...readLocal('edits', {}) });
    } catch {
      return emptyEdits;
    }
  });
  const [featured, setFeatured] = useState(() => projectList('featured', initialFeatured));
  const [favorites, setFavorites] = useState(() => projectList('favorites', []));

  useLayoutEffect(() => {
    const colors = palette(profile.accent, theme);
    Object.entries(colors).forEach(([key, value]) =>
      document.documentElement.style.setProperty(key, String(value)),
    );
  }, [profile.accent, theme]);

  useLayoutEffect(() => {
    const icon = document.querySelector<HTMLLinkElement>('#foliox-icon');
    if (!icon || profile.accent === defaultProfile.accent) return;
    const original = icon.getAttribute('href')!;
    const fallbacks = document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]:not(#foliox-icon)');
    // Some browsers prefer an exact-size static icon over the updated scalable one.
    fallbacks.forEach((link) => link.removeAttribute('rel'));
    icon.href = faviconURL(profile.accent);
    return () => {
      icon.setAttribute('href', original);
      fallbacks.forEach((link) => {
        link.rel = 'icon';
      });
    };
  }, [profile.accent]);

  function toggleProject(group: 'featured' | 'favorites', slug: string) {
    const featuring = group === 'featured';
    const list = featuring ? featured : favorites;
    const removing = list.includes(slug);
    const next = removing ? list.filter((id) => id !== slug) : [slug, ...list];
    (featuring ? setFeatured : setFavorites)(next);
    if (!saveLocal(group, next)) {
      notify('Local storage unavailable. Changed for this visit only.', true);
      return;
    }
    if (featuring) notify(removing ? 'Removed from featured work' : 'Project featured on the homepage');
    else notify(removing ? 'Removed from favorites' : 'Project saved to favorites');
  }

  function apply(next: Profile, mode: Theme, sample: SampleEdits) {
    setProfile(next);
    setEdits(sample);
    return [saveLocal('profile', next), saveLocal('edits', sample), setTheme(mode)].every(Boolean);
  }

  function saveChanges(next: Profile, mode: Theme, sample: SampleEdits, selected: string[]) {
    setFeatured(selected);
    const saved = saveLocal('featured', selected);
    if (apply(next, mode, sample) && saved) notify('Changes saved in this browser');
    else notify('Could not save locally. Your changes are temporary.', true);
  }

  function reset() {
    setFeatured(initialFeatured);
    setFavorites([]);
    const result = [
      apply(defaultProfile, 'light', emptyEdits),
      saveLocal('featured', initialFeatured),
      saveLocal('favorites', []),
    ];
    if (result.every(Boolean)) notify('Original demo content restored');
    else notify('Local storage unavailable. Reset for this visit only.', true);
  }

  return (
    <PortfolioContext.Provider
      value={{ profile, edits, featured, favorites, toggleProject, saveChanges, reset }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}
