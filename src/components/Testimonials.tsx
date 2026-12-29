import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { testimonials } from '@/data/career';
import { projects } from '@/data/projects';
import { padded } from '@/utils/appearance';
import { TextLink, stagger } from './Elements';

type Testimonial = (typeof testimonials)[number];

function Client({ entry }: { entry: Testimonial }) {
  const project = projects.find((p) => p.slug === entry.project)!;
  return (
    <figcaption>
      <strong>{entry.name}</strong>
      <span>
        {entry.role},{' '}
        <Link to={`/work/${project.slug}`}>
          {project.title}
          <ArrowUpRight size={14} />
        </Link>
      </span>
    </figcaption>
  );
}

export function TestimonialCard({ entry, index }: { entry: Testimonial; index: number }) {
  return (
    <figure className="testimonial-entry" data-reveal style={stagger(index)}>
      <blockquote>&ldquo;{entry.quote}&rdquo;</blockquote>
      <Client entry={entry} />
    </figure>
  );
}

export function TestimonialFeature({ home = false }: { home?: boolean }) {
  const [index, setIndex] = useState(0);
  const entry = testimonials[index];
  const count = testimonials.length;
  return (
    <section
      className="testimonial-feature"
      aria-label="Featured sample feedback"
      aria-roledescription="carousel"
    >
      <div className="page-width testimonial-body" data-reveal>
        <div className="quote-label">
          <h2 className="kicker">{home ? 'Client testimonials' : 'Featured testimonial'}</h2>
          <span className="sample-note">Fictional feedback for demonstration.</span>
          {home && <TextLink to="/testimonials">All testimonials</TextLink>}
        </div>
        <div className="quote-stage">
          <div aria-live="polite" aria-atomic="true">
            <figure key={entry.name} className="rise-in">
              <blockquote>&ldquo;{entry.quote}&rdquo;</blockquote>
              <Client entry={entry} />
            </figure>
          </div>
          <div className="slider-navigation">
            <span className="kicker">
              {padded(index + 1)} / {padded(count)}
            </span>
            <button
              className="icon-button"
              aria-label="Previous testimonial"
              onClick={() => setIndex((index - 1 + count) % count)}
            >
              <ArrowLeft />
            </button>
            <button
              className="icon-button"
              aria-label="Next testimonial"
              onClick={() => setIndex((index + 1) % count)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
