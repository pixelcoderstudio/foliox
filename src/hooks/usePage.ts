import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router';
import { usePortfolio } from '@/context/PortfolioContext';

export function usePage(title: string, description: string) {
  const { profile } = usePortfolio();
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    document.title =
      pathname === '/'
        ? `FolioX | ${title}`
        : [title, !title.includes('FolioX') && 'FolioX', !title.includes(profile.name) && profile.name]
            .filter(Boolean)
            .join(' | ');
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    const cover = document.querySelector<HTMLMetaElement>('meta[property="og:image"]')!;
    const shareURL = new URL(cover.content, window.location.origin);
    cover.content = shareURL.href;
    const metadata = {
      'og:title': document.title,
      'og:description': description,
      'og:type': pathname.startsWith('/journal/') && title !== 'Page not found' ? 'article' : 'website',
      'og:url': `${shareURL.origin}${pathname}`,
    };
    for (const [property, value] of Object.entries(metadata)) {
      let tag = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', property);
        document.head.appendChild(tag);
      }
      tag.content = value;
    }
  }, [title, description, profile.name, pathname]);
}

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function usePageMotion() {
  const { pathname, hash, search, state, key } = useLocation();
  const action = useNavigationType();
  const positions = useRef(new Map<string, number>());
  useLayoutEffect(() => {
    const oldMode = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => {
      window.history.scrollRestoration = oldMode;
    };
  }, []);

  useLayoutEffect(() => {
    const saved = positions.current;
    const filtering = state?.filterChange && action === 'REPLACE';
    if (!filtering) {
      const target = hash && document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView({ behavior: reducedMotion() ? 'instant' : 'smooth' });
      else {
        window.scrollTo({ top: action === 'POP' ? (saved.get(key) ?? 0) : 0, behavior: 'instant' });
        if (action !== 'POP') document.getElementById('main')?.focus({ preventScroll: true });
      }
    }
    return () => {
      if (saved.size > 70) saved.delete(saved.keys().next().value!);
      saved.set(key, window.scrollY);
    };
  }, [key, hash, action, state]);

  useEffect(() => {
    if (reducedMotion() || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry) => {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          });
      },
      { rootMargin: '0px 0px 50px' },
    );
    document.querySelectorAll('[data-reveal]:not(.revealed)').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname, search]);
}
