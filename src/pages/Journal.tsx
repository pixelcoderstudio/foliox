import { X } from 'lucide-react';
import { EmptyState, FilterSelect, PageHeading, SearchInput } from '@/components/Elements';
import { JournalCard } from '@/components/Journal';
import { articles, articleTopics } from '@/data/articles';
import { useFilters } from '@/hooks/useFilters';
import { usePage } from '@/hooks/usePage';

const allTopics = 'All topics';

export default function Journal() {
  usePage(
    'Journal',
    'Read essays on typography, digital design, creative practice and the craft of building for the web.',
  );
  const { get, set, clear } = useFilters();
  const query = get('q').trim().toLowerCase();
  const topic = get('category');
  const filtering = !!(query || topic);
  const entries = filtering
    ? articles.filter((article) => {
        if (topic && article.category !== topic) return false;
        const content = [
          article.title,
          article.category,
          article.intro,
          article.quote,
          ...article.sections.flatMap((s) => [s.heading, ...s.paragraphs]),
        ];
        return content.join(' ').toLowerCase().includes(query);
      })
    : articles.slice(1);
  const selectTopic = (label: string) => set('category', label === allTopics ? '' : label);
  return (
    <div className="page-width end-space journal-index">
      <PageHeading title="Journal" count={articles.length}>
        Notes from the studio on typography, interaction, and what happens between an idea and a finished
        piece of work.
      </PageHeading>
      <div className="journal-filters ruled" role="group" aria-label="Filter articles">
        <div className="topic-links">
          {[allTopics, ...articleTopics].map((label) => (
            <button
              key={label}
              aria-pressed={(topic || allTopics) === label}
              onClick={() => selectTopic(label)}
            >
              {label}
            </button>
          ))}
        </div>
        <FilterSelect
          label="Article category"
          value={topic || allTopics}
          options={[allTopics, ...articleTopics]}
          onChange={selectTopic}
        />
        <SearchInput label="Search articles" value={get('q')} onChange={(q) => set('q', q)} />
      </div>
      {!filtering && <JournalCard article={articles[0]} featured />}
      <section>
        {filtering ? (
          <div className="results-bar" aria-live="polite">
            <h2>
              {entries.length} {entries.length === 1 ? 'article' : 'articles'}
            </h2>
            {!!entries.length && (
              <button className="compact-button" onClick={clear}>
                Clear filters <X size={15} />
              </button>
            )}
          </div>
        ) : (
          <h2 className="kicker article-index-label">More articles</h2>
        )}
        {entries.length ? (
          <div className="journal-grid">
            {entries.map((entry, i) => (
              <JournalCard article={entry} index={i} key={entry.slug} priority={filtering && i < 3} />
            ))}
          </div>
        ) : (
          <EmptyState noun="articles" clear={clear} />
        )}
      </section>
    </div>
  );
}
