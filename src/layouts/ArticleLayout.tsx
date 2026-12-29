import { Link, useLocation } from 'react-router';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ArticleMeta, JournalPreviews } from '@/components/Journal';
import { BackLink, Photo, ShareLinks } from '@/components/Elements';
import { usePortfolio } from '@/context/PortfolioContext';
import { usePage } from '@/hooks/usePage';
import { articles, type Article } from '@/data/articles';

export default function ArticleLayout({ article }: { article: Article }) {
  const { profile } = usePortfolio();
  const { state } = useLocation();
  usePage(article.title, article.intro);
  const index = articles.indexOf(article);
  const previous = articles[(index + articles.length - 1) % articles.length];
  const next = articles[(index + 1) % articles.length];
  const related = articles
    .filter((a) => a !== article && a !== next && a !== previous)
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
    .slice(0, 3);
  return (
    <>
      <article className="page-width article-page">
        <div className="detail-toolbar">
          <BackLink to={`/journal${state?.journalQuery || ''}`}>Back to journal</BackLink>
          <div className="detail-actions">
            <ShareLinks title={article.title} noun="article" />
          </div>
        </div>
        <header className="article-heading">
          <ArticleMeta article={article} date />
          <h1 className="display rise-in">{article.title}</h1>
          <p>By {profile.name}</p>
        </header>
        <Photo image={article.images[0]} className="article-cover" eager />
        <div className="article-body">
          <p className="lead">{article.intro}</p>
          {article.sections.map((section, i) => (
            <section key={section.heading}>
              <h2 className="subheading" data-reveal>
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, j) => (
                <p key={j}>{paragraph}</p>
              ))}
              {i === 0 && <blockquote data-reveal>&ldquo;{article.quote}&rdquo;</blockquote>}
              {i === 1 && (
                <div className="article-inline" data-reveal>
                  <Photo image={article.images[1]} />
                  <Photo image={article.images[2]} />
                </div>
              )}
            </section>
          ))}
          <div className="article-end ruled">
            <div>
              <p>{profile.name}</p>
              <span>{profile.title}</span>
            </div>
            <div className="detail-actions">
              <ShareLinks title={article.title} noun="article" />
            </div>
          </div>
        </div>
        <nav aria-label="Other articles" className="article-navigation ruled">
          <Link to={`/journal/${previous.slug}`}>
            <span className="kicker">
              <ArrowLeft size={16} />
              Previous article
            </span>
            {previous.title}
          </Link>
          <Link to={`/journal/${next.slug}`}>
            <span className="kicker">
              Next article
              <ArrowRight size={16} />
            </span>
            {next.title}
          </Link>
        </nav>
      </article>
      <JournalPreviews entries={related} title="Related reading" />
    </>
  );
}
