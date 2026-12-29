import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { ArrowUp, ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { mainLinks, moreLinks, socialNames, socialNetworks } from '@/data/profile';
import { projects } from '@/data/projects';
import { usePortfolio } from '@/context/PortfolioContext';
import { useTheme } from '@/context/ThemeContext';
import { isWebAddress, padded } from '@/utils/appearance';
import { reducedMotion, usePageMotion } from '@/hooks/usePage';
import { Modal } from '@/components/Modal';
import { MenuSearch } from '@/components/MenuSearch';
import { Asterisk } from '@/components/Elements';
import { Wordmark } from '@/components/Wordmark';

export function Availability({ available }: { available: boolean }) {
  return (
    <span className={`availability ${available ? '' : 'unavailable'}`}>
      <span aria-hidden="true" />
      {available ? 'Available for work' : 'Currently booked'}
    </span>
  );
}

export function SocialLinks() {
  const { profile } = usePortfolio();
  return (
    <div className="social-links">
      {socialNetworks
        .filter((id) => isWebAddress(profile[id]))
        .map((id) => (
          <a key={id} href={profile[id]} target="_blank" rel="noreferrer">
            {socialNames[id]}
            <ArrowUpRight size={15} />
          </a>
        ))}
    </div>
  );
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const next = theme === 'light' ? 'dark' : 'light';
  const label = `Switch to ${next} theme`;
  return (
    <button className="theme-toggle" onClick={() => setTheme(next)} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" width="23" height="23" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 2a10 10 0 1 0 0 20z" fill="currentColor" />
      </svg>
    </button>
  );
}

function MobileNavigation({ close, search }: { close: () => void; search: boolean }) {
  const { profile } = usePortfolio();
  return (
    <Modal label="Site menu" onClose={close} className="site-menu">
      <Wordmark home onClick={close} />
      <MenuSearch focus={search} onClose={close}>
        <nav aria-label="All pages" className="drawer-nav">
          {mainLinks.map(([path, label], index) => (
            <NavLink key={path} to={path} onClick={close} style={{ animationDelay: `${index * 40}ms` }}>
              <small>{padded(index + 1)}</small>
              {label}
              <ArrowUpRight />
            </NavLink>
          ))}
        </nav>
        <nav className="drawer-more" aria-label="More pages">
          {moreLinks.map(([path, label]) => (
            <NavLink key={path} to={path} onClick={close}>
              {label}
            </NavLink>
          ))}
        </nav>
      </MenuSearch>
      <div className="mt-auto pt-9">
        <Availability available={profile.available} />
      </div>
    </Modal>
  );
}

function Navbar() {
  const { profile } = usePortfolio();
  const [open, setOpen] = useState<'menu' | 'search' | null>(null);
  const header = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    setOpen(null);
  }, [pathname]);
  // Make the shortcut available as soon as the first page is visible.
  useLayoutEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (
        !(event.metaKey || event.ctrlKey) ||
        event.key.toLowerCase() !== 'k' ||
        event.shiftKey ||
        event.altKey
      )
        return;
      if (document.querySelector('dialog[open]')) return;
      event.preventDefault();
      setOpen('search');
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);
  useEffect(() => {
    const node = header.current!;
    let anchor = window.scrollY;
    node.classList.remove('off-screen');
    function handleScroll() {
      const top = Math.max(window.scrollY, 0);
      if (Math.abs(top - anchor) < 9 && top > 60) return;
      node.classList.toggle('off-screen', top > anchor && top > node.offsetHeight * 2);
      anchor = top;
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);
  return (
    <header ref={header} className="masthead">
      <div className="page-width header-inner">
        <Wordmark home />
        <nav className="main-nav" aria-label="Primary">
          {mainLinks.map(([path, label]) => (
            <NavLink key={path} to={path}>
              {label}
              {path === '/work' && <sup aria-hidden="true">{projects.length}</sup>}
              {path === '/contact' && <ArrowUpRight size={16} strokeWidth={2} />}
            </NavLink>
          ))}
        </nav>
        <div className="nav-actions">
          <Link to="/contact" className="status-link">
            <Availability available={profile.available} />
          </Link>
          <ThemeToggle />
          <button
            className="menu-toggle"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={!!open}
            aria-keyshortcuts="Control+k Meta+k"
            onClick={() => setOpen('menu')}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      {open && <MobileNavigation search={open === 'search'} close={() => setOpen(null)} />}
    </header>
  );
}

function ScrollProgress() {
  const progress = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const remaining = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = remaining <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / remaining));
      if (progress.current) progress.current.style.transform = `scaleX(${ratio})`;
    }
    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);
  return <div aria-hidden="true" className="scroll-progress" ref={progress} />;
}

function ScrollToTop() {
  return (
    <button
      className="top-link"
      onClick={() => {
        document.querySelector<HTMLAnchorElement>('header .wordmark')?.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: reducedMotion() ? 'instant' : 'smooth' });
      }}
    >
      Back to top <ArrowUp size={17} />
    </button>
  );
}

function Footer() {
  const { profile } = usePortfolio();
  const { pathname } = useLocation();
  const showCTA = !['/contact', '/customize', '/builder'].includes(pathname);
  return (
    <footer className="site-footer">
      <div className="page-width">
        {showCTA && (
          <Link className="footer-cta" to="/contact" data-reveal>
            <Asterisk />
            <span>Let&rsquo;s collaborate</span>
            <ArrowUpRight strokeWidth={1.5} />
          </Link>
        )}
        <div className="footer-info">
          <div className="footer-brand">
            <Wordmark home />
            <p>
              Independent design and development by {profile.name}. Based in {profile.location}, working
              worldwide.
            </p>
          </div>
          <nav aria-label="Footer navigation">
            {mainLinks.map(([path, label]) => (
              <Link key={path} to={path}>
                {label}
              </Link>
            ))}
          </nav>
          <nav aria-label="More about the portfolio">
            {moreLinks.map(([path, label]) => (
              <Link key={path} to={path}>
                {path === '/customize' && <SlidersHorizontal size={14} />}
                {label}
              </Link>
            ))}
          </nav>
          <div className="footer-contact">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <SocialLinks />
          </div>
        </div>
        <div className="footer-base">
          <small>&copy; {new Date().getFullYear()} FolioX. All rights reserved.</small>
          <small>Designed by PixelCoderStudio at Megamart.</small>
          <ScrollToTop />
        </div>
      </div>
    </footer>
  );
}

export default function SiteLayout({ children }: { children: ReactNode }) {
  const { pathname, search } = useLocation();
  usePageMotion();
  return (
    <>
      <a href={`${location.origin}${pathname}${search}#main`} className="skip-link">
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main" key={pathname} tabIndex={-1} className="page-transition">
        {children}
      </main>
      <Footer />
    </>
  );
}
