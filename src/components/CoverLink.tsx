import { type MouseEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { Link, useNavigate } from 'react-router';
import { reducedMotion } from '@/hooks/usePage';

type CoverLinkProps = {
  to: string;
  className?: string;
  children: ReactNode;
  state?: { workQuery?: string; journalQuery?: string };
};

export default function CoverLink({ to, state, className, children }: CoverLinkProps) {
  const navigate = useNavigate();

  function open(event: MouseEvent<HTMLAnchorElement>) {
    if (
      !document.startViewTransition ||
      reducedMotion() ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.shiftKey ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    )
      return;
    const source = event.currentTarget.querySelector<HTMLElement>('.hover-photo');
    if (!source) return;
    const bounds = source.getBoundingClientRect();
    if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;

    event.preventDefault();
    source.dataset.shared = 'cover';
    let cover: HTMLElement | null = null;
    const transition = document.startViewTransition(() => {
      // The browser needs the destination DOM before it takes its second snapshot.
      flushSync(() => navigate(to, { state }));
      const main = document.querySelector('main');
      if (!main) return;
      main.classList.add('cover-arrival');
      cover = main.querySelector('.case-hero .hover-photo, .article-cover');
      if (cover) cover.dataset.shared = 'cover';
    });
    void transition.finished.finally(() => {
      delete source.dataset.shared;
      if (cover) delete cover.dataset.shared;
    });
  }

  return (
    <Link to={to} state={state} onClick={open} className={className}>
      {children}
    </Link>
  );
}
