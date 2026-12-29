import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { usePortfolio } from '@/context/PortfolioContext';
import { mainLinks, moreLinks } from '@/data/profile';
import { projects } from '@/data/projects';
import { articles } from '@/data/articles';
import type { ImageKey } from '@/data/images';
import { Photo } from './Elements';

type Result = { path: string; name: string; label: string; image?: ImageKey; keywords: string };
type MenuSearchProps = { focus: boolean; onClose: () => void; children: ReactNode };

export function MenuSearch({ focus, onClose, children }: MenuSearchProps) {
  const { profile, edits } = usePortfolio();
  const input = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLElement>(null);
  const [query, setQuery] = useState('');
  const search = query.trim().toLowerCase();

  useEffect(() => {
    if (focus) input.current?.focus({ preventScroll: true });
  }, [focus]);

  const records: Result[] = [
    ...[['/', 'Home'], ...mainLinks, ...moreLinks].map(([path, name]) => ({
      path,
      name,
      label: 'Page',
      keywords: path === '/about' ? `${profile.name} CV` : path,
    })),
    ...projects.map((project) => ({
      path: `/work/${project.slug}`,
      name: project.title,
      label: `Work / ${project.category}`,
      image: project.images[0],
      keywords: [
        edits.clients[project.slug] || project.client,
        ...project.services,
        ...project.tools,
        project.year,
      ].join(' '),
    })),
    ...articles.map((article) => ({
      path: `/journal/${article.slug}`,
      name: article.title,
      label: `Journal / ${article.category}`,
      image: article.images[0],
      keywords: article.intro,
    })),
  ];
  const terms = search.split(/\s+/);
  const matches = records.filter((entry) => {
    const copy = `${entry.name} ${entry.label} ${entry.keywords}`.toLowerCase();
    return terms.every((term) => copy.includes(term));
  });

  function navigate(event: KeyboardEvent) {
    if (!search || !results.current) return;
    const links = [...results.current.querySelectorAll('a')];
    if (event.key === 'Enter' && event.target === input.current) {
      event.preventDefault();
      links[0]?.click();
      return;
    }
    if (!['ArrowUp', 'ArrowDown'].includes(event.key)) return;
    const index = links.indexOf(event.target as HTMLAnchorElement);
    const next = index + (event.key === 'ArrowDown' ? 1 : -1);
    event.preventDefault();
    (links[next] || input.current)?.focus();
  }

  return (
    <div className="menu-search" onKeyDown={navigate}>
      <div className="search-field">
        <Search size={19} />
        <input
          ref={input}
          type="search"
          aria-label="Search portfolio"
          aria-keyshortcuts="Control+k Meta+k"
          placeholder="Search work, articles & pages"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            if (results.current) results.current.scrollTop = 0;
          }}
        />
        {query ? (
          <button
            onClick={() => {
              setQuery('');
              input.current?.focus();
            }}
            aria-label="Clear search"
          >
            <X size={17} />
          </button>
        ) : (
          <kbd>{/mac/i.test(navigator.platform) ? 'Cmd K' : 'Ctrl K'}</kbd>
        )}
      </div>
      {search ? (
        <>
          <p role="status" className="sample-note">
            {matches.length
              ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'}`
              : 'No matches. Try another name or topic.'}
          </p>
          <nav className="search-links" aria-label="Portfolio search results" ref={results}>
            {matches.map((item) => (
              <Link to={item.path} key={item.path} onClick={onClose}>
                {item.image && <Photo image={item.image} small />}
                <span>
                  <small>{item.label}</small>
                  {item.name}
                </span>
                <ArrowUpRight size={18} />
              </Link>
            ))}
          </nav>
        </>
      ) : (
        children
      )}
    </div>
  );
}
