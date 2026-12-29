import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, ArrowUpRight, Check, ChevronDown, Copy, Search, Share2, X } from 'lucide-react';
import { useToast } from '@/context/ToastContext';
import { descriptions, imageURL, type ImageKey } from '@/data/images';
import { reducedMotion } from '@/hooks/usePage';
import { padded } from '@/utils/appearance';
import { Modal } from './Modal';

export function Asterisk({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={`asterisk ${className}`} aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} fill="currentColor" d="M44 0h12v100H44z" transform={`rotate(${i * 30} 50 50)`} />
      ))}
    </svg>
  );
}

export function Photo({
  image,
  className = '',
  eager = false,
  small = false,
}: {
  image: ImageKey;
  className?: string;
  eager?: boolean;
  small?: boolean;
}) {
  const portrait = image.startsWith('portrait');
  return (
    <img
      src={imageURL(image, small)}
      alt={descriptions[image]}
      className={className}
      width={portrait ? 1254 : small ? 180 : 764}
      height={portrait ? 1254 : small ? 120 : 508}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}

export function HoverPhoto({
  image,
  eager,
  label = 'View',
  preview = false,
}: {
  image: ImageKey;
  eager?: boolean;
  label?: string;
  preview?: boolean;
}) {
  return (
    <div
      className="hover-photo"
      onPointerMove={(event) => {
        if (event.pointerType === 'touch') return;
        const node = event.currentTarget;
        if (!node.dataset.pointing) node.dataset.pointing = 'true';
        const bounds = node.getBoundingClientRect();
        node.style.setProperty(
          '--mx',
          `${Math.min(bounds.width - 46, Math.max(46, event.clientX - bounds.left))}px`,
        );
        node.style.setProperty(
          '--my',
          `${Math.min(bounds.height - 46, Math.max(46, event.clientY - bounds.top))}px`,
        );
      }}
      onPointerLeave={(event) => {
        delete event.currentTarget.dataset.pointing;
      }}
    >
      <Photo image={image} key={image} eager={eager} className={preview ? 'changing-cover' : undefined} />
      <span className="cursor-hint" aria-hidden="true">
        {label}
        <ArrowUpRight size={17} />
      </span>
    </div>
  );
}

export function TextLink({
  children,
  to,
  className = '',
}: {
  children: ReactNode;
  to: string;
  className?: string;
}) {
  return (
    <Link to={to} className={`text-link ${className}`}>
      {children}
      <ArrowUpRight size={19} />
    </Link>
  );
}

export function BackLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="back-link">
      <ArrowLeft size={18} />
      {children}
    </Link>
  );
}

export function SectionHeader({
  title,
  count,
  children,
}: {
  title: string;
  count?: number;
  children?: ReactNode;
}) {
  return (
    <div className="section-header" data-reveal>
      <h2 className="section-heading">
        {title}
        {count !== undefined && <sup>({padded(count)})</sup>}
      </h2>
      {children}
    </div>
  );
}

export function PageHeading({
  title,
  children,
  count,
}: {
  title: string;
  children?: ReactNode;
  count?: number;
}) {
  return (
    <div className="page-heading">
      <h1 className="display rise-in">
        {title}
        {count !== undefined ? <sup>({padded(count)})</sup> : <span className="accent">.</span>}
      </h1>
      {children && <div className="page-intro">{children}</div>}
    </div>
  );
}

export function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    if (reducedMotion() || !('IntersectionObserver' in window)) return;
    let frame: number;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const step = (time: number) => {
        const t = Math.min(1, Math.max(0, (time - start) / 850));
        setDisplay(Math.round(value * (1 - (1 - t) ** 3)));
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
    observer.observe(ref.current!);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return <span ref={ref}>{display}</span>;
}

export function SearchInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className="search-field">
      <Search size={19} />
      <input
        ref={input}
        aria-label={label}
        type="search"
        value={value}
        placeholder={label}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button
          aria-label="Clear search"
          onClick={() => {
            onChange('');
            input.current?.focus();
          }}
        >
          <X size={17} />
        </button>
      )}
    </div>
  );
}

export function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (choice: string) => void;
}) {
  return (
    <label className="filter-select">
      <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <ChevronDown size={17} />
    </label>
  );
}

export function EmptyState({ noun, clear }: { noun: string; clear: () => void }) {
  return (
    <div className="empty-state">
      <Asterisk />
      <h2 className="subheading">No {noun} found.</h2>
      <p>Try a different keyword or remove a filter.</p>
      <button onClick={clear} className="text-link">
        Clear filters <X size={16} />
      </button>
    </div>
  );
}

function useCopy(text: string, confirmation: string) {
  const notify = useToast();
  const [manualCopy, setManualCopy] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      notify(confirmation);
    } catch {
      setManualCopy(true);
    }
  }
  return { copy, copied, manualCopy, close: () => setManualCopy(false) };
}

function CopyDialog({ label, text, close }: { label: string; text: string; close: () => void }) {
  return (
    <Modal label={`Copy ${label}`} onClose={close}>
      <h2 className="subheading">Copy {label}</h2>
      <p className="body-copy my-5">Select and copy the {label} below.</p>
      <input
        autoFocus
        className="copy-field"
        aria-label={label}
        value={text}
        readOnly
        onFocus={(e) => e.currentTarget.select()}
        onClick={(e) => e.currentTarget.select()}
      />
    </Modal>
  );
}

export function EmailContact({ email }: { email: string }) {
  const { copy, copied, manualCopy, close } = useCopy(email, 'Email address copied');
  return (
    <div className="email-contact">
      <a href={`mailto:${email}`} title="Open email app">
        {email}
        <ArrowUpRight />
      </a>
      <button
        type="button"
        className="copy-address"
        onClick={copy}
        aria-label="Copy email address"
        title={copied ? 'Copied' : 'Copy email address'}
      >
        {copied ? <Check size={17} /> : <Copy size={17} />}
      </button>
      {manualCopy && <CopyDialog label="email address" text={email} close={close} />}
    </div>
  );
}

export function ShareLinks({ title, noun }: { title: string; noun: 'project' | 'article' }) {
  const url = window.location.href;
  const { copy, copied, manualCopy, close } = useCopy(url, 'Link copied to clipboard');
  async function share() {
    try {
      await navigator.share({ title, url });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) await copy();
    }
  }
  return (
    <>
      <button className="compact-button" aria-label={`Copy ${noun} URL`} title="Copy link" onClick={copy}>
        {copied ? <Check size={17} /> : <Copy size={17} />}
        {copied ? 'Copied' : 'Copy link'}
      </button>
      {noun === 'article' && typeof navigator.share === 'function' && (
        <button className="compact-button" onClick={share}>
          <Share2 size={17} />
          Share
        </button>
      )}
      {manualCopy && <CopyDialog label="link" text={url} close={close} />}
    </>
  );
}

export const stagger = (index: number): CSSProperties =>
  ({ '--delay': `${(index % 3) * 65}ms` }) as CSSProperties;
