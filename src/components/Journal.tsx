import { useLocation } from 'react-router';
import CoverLink from './CoverLink';
import { ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '@/context/PortfolioContext';
import { type Article, readingTime, articles } from '@/data/articles';
import { formatDate } from '@/utils/appearance';
import { HoverPhoto, SectionHeader, TextLink, stagger } from './Elements';

export function ArticleMeta({ article, date = false }: { article: Article; date?: boolean }) {
  const { edits } = usePortfolio();
  const published = edits.dates[article.slug] || article.published;
  return (
    <div className="article-meta kicker">
      <span>{article.category}</span>
      {date && <time dateTime={published}>{formatDate(published)}</time>}
      <span>{readingTime(article)}</span>
    </div>
  );
}

export function JournalCard({
  article,
  index = 0,
  featured = false,
  priority = false,
}: {
  article: Article;
  index?: number;
  featured?: boolean;
  priority?: boolean;
}) {
  const { pathname, search } = useLocation();
  const Heading = featured ? 'h2' : 'h3';
  return (
    <article className={featured ? 'featured-article' : 'journal-entry'} data-reveal style={stagger(index)}>
      <CoverLink
        to={`/journal/${article.slug}`}
        state={{ journalQuery: pathname === '/journal' ? search : '' }}
      >
        <HoverPhoto image={article.images[0]} label="Read" eager={priority || featured} />
        <div className="entry-info">
          {featured && <span className="kicker featured-label">Featured article</span>}
          <ArticleMeta article={article} />
          <Heading>{article.title}</Heading>
          {featured && <p className="body-copy">{article.intro}</p>}
          <span className="project-open">
            Read article <ArrowUpRight size={18} />
          </span>
        </div>
      </CoverLink>
    </article>
  );
}

export function JournalPreviews({ entries, title = 'Journal' }: { entries?: Article[]; title?: string }) {
  return (
    <section className="page-width section-space journal-previews">
      <SectionHeader title={title}>
        <TextLink to="/journal">View journal</TextLink>
      </SectionHeader>
      <div className="journal-grid">
        {(entries ?? articles.slice(0, 3)).map((entry, i) => (
          <JournalCard key={entry.slug} article={entry} index={i} />
        ))}
      </div>
    </section>
  );
}
