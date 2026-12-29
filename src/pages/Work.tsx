import { Grid2X2, Heart, List, SlidersHorizontal, Star, X } from 'lucide-react';
import { usePortfolio } from '@/context/PortfolioContext';
import { categories, projects } from '@/data/projects';
import { useFilters } from '@/hooks/useFilters';
import { usePage } from '@/hooks/usePage';
import { EmptyState, FilterSelect, PageHeading, SearchInput } from '@/components/Elements';
import { ProjectGallery } from '@/components/Projects';
import { ShowreelButton } from '@/components/Showreel';

const sorts = ['Newest first', 'Oldest first', 'Title A-Z', 'Title Z-A'];
const all = 'All categories';

function ProjectFilter({ filters }: { filters: ReturnType<typeof useFilters> }) {
  const { get, set } = filters;
  const list = get('view') === 'list';
  return (
    <div className="project-filters" role="group" aria-label="Project filters and view">
      <SearchInput label="Search projects" value={get('q')} onChange={(q) => set('q', q)} />
      <FilterSelect
        label="Category"
        value={get('category') || all}
        options={[all, ...categories]}
        onChange={(v) => set('category', v === all ? '' : v)}
      />
      <FilterSelect
        label="Sort projects"
        value={get('sort') || sorts[0]}
        options={sorts}
        onChange={(v) => set('sort', v === sorts[0] ? '' : v)}
      />
      <div className="filter-toggles">
        <button
          className="compact-button"
          aria-pressed={!!get('featured')}
          onClick={() => set('featured', get('featured') ? '' : '1')}
        >
          <Star size={17} />
          Featured
        </button>
        <button
          className="compact-button"
          aria-pressed={!!get('favorites')}
          onClick={() => set('favorites', get('favorites') ? '' : '1')}
        >
          <Heart size={17} />
          Favorites
        </button>
      </div>
      <div className="view-mode">
        <button title="Grid view" aria-label="Grid view" aria-pressed={!list} onClick={() => set('view', '')}>
          <Grid2X2 size={19} />
        </button>
        <button
          title="List view"
          aria-label="List view"
          aria-pressed={list}
          onClick={() => set('view', 'list')}
        >
          <List size={22} />
        </button>
      </div>
    </div>
  );
}

export default function Work() {
  usePage(
    'Work',
    'Browse the FolioX collection of visual identities, digital products, websites, campaigns and editorial projects.',
  );
  const { favorites, featured, edits } = usePortfolio();
  const filters = useFilters();
  const { get, clear } = filters;
  const filtered = ['q', 'category', 'favorites', 'featured', 'sort'].some((key) => get(key));
  const query = get('q').trim().toLowerCase();
  const entries = projects.filter((p) => {
    if (get('category') && get('category') !== p.category) return false;
    if (get('featured') && !featured.includes(p.slug)) return false;
    if (get('favorites') && !favorites.includes(p.slug)) return false;
    const keywords = [
      p.title,
      p.category,
      p.summary,
      edits.clients[p.slug] || p.client,
      p.year,
      ...p.tools,
      ...p.services,
    ];
    return keywords.join(' ').toLowerCase().includes(query);
  });
  switch (get('sort')) {
    case 'Oldest first':
      entries.sort((a, b) => a.year - b.year);
      break;
    case 'Title A-Z':
      entries.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'Title Z-A':
      entries.sort((a, b) => b.title.localeCompare(a.title));
      break;
    default:
      entries.sort((a, b) => b.year - a.year);
  }
  return (
    <div className="page-width end-space work-page">
      <PageHeading title="Work" count={projects.length}>
        A collection of websites, identities, products and images, from the first sketch to the final frame.
      </PageHeading>
      <section aria-label="Project gallery">
        <h2 className="sr-only">Project gallery</h2>
        <ProjectFilter filters={filters} />
        <div className="results-bar">
          <span aria-live="polite">
            {entries.length} {entries.length === 1 ? 'project' : 'projects'}
            {!filtered && ' / Fictional client work'}
          </span>
          {filtered && entries.length > 0 && (
            <button className="compact-button" onClick={clear}>
              Clear filters <X size={15} />
            </button>
          )}
          {entries.length > 0 && <ShowreelButton projects={entries} />}
        </div>
        {entries.length ? (
          <>
            <ProjectGallery entries={entries} list={get('view') === 'list'} />
            <p className="management-note">
              <SlidersHorizontal size={14} />
              Star to feature, heart to save locally.
            </p>
          </>
        ) : (
          <EmptyState noun="projects" clear={clear} />
        )}
      </section>
    </div>
  );
}
