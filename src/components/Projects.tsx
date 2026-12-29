import { useState } from 'react';
import { useLocation } from 'react-router';
import { ArrowUpRight, Expand, Heart, Star } from 'lucide-react';
import { usePortfolio } from '@/context/PortfolioContext';
import { selectedProjects, type Project } from '@/data/projects';
import { descriptions } from '@/data/images';
import { HoverPhoto, Photo, SectionHeader, stagger, TextLink } from './Elements';
import { ImageLightbox } from './ImageLightbox';
import CoverLink from './CoverLink';

export function ProjectActions({ project }: { project: Project }) {
  const { featured, favorites, toggleProject } = usePortfolio();
  const isFeatured = featured.includes(project.slug);
  const saved = favorites.includes(project.slug);
  const featureLabel = isFeatured
    ? `Remove ${project.title} from featured work`
    : `Feature ${project.title} on the homepage`;
  const saveLabel = saved ? `Remove ${project.title} from favorites` : `Save ${project.title} to favorites`;
  return (
    <div className="project-actions">
      <button
        aria-label={featureLabel}
        title={featureLabel}
        aria-pressed={isFeatured}
        onClick={() => toggleProject('featured', project.slug)}
      >
        <Star size={19} fill={isFeatured ? 'currentColor' : 'none'} />
      </button>
      <button
        aria-label={saveLabel}
        title={saveLabel}
        aria-pressed={saved}
        onClick={() => toggleProject('favorites', project.slug)}
      >
        <Heart size={19} fill={saved ? 'currentColor' : 'none'} />
      </button>
    </div>
  );
}

type CardProps = { project: Project; index: number; version?: 'featured' | 'related' | 'gallery' };

export function ProjectCard({ project, index, version = 'gallery' }: CardProps) {
  const { search } = useLocation();
  const url = `/work/${project.slug}`;
  const [preview, setPreview] = useState(0);
  const [viewing, setViewing] = useState(false);
  const featured = version === 'featured';
  const workQuery = version === 'gallery' ? search : '';
  return (
    <article
      className={`project-card ${version}-card`}
      data-slug={project.slug}
      data-reveal
      style={stagger(index)}
    >
      <CoverLink to={url} state={{ workQuery }} className="project-link">
        <HoverPhoto
          image={project.images[preview]}
          preview={featured}
          eager={version === 'gallery' && index < 2}
        />
        <div className="project-caption">
          <div className="project-meta kicker">
            <span>{project.category}</span>
            <span>{project.year}</span>
          </div>
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          <span className="project-open">
            {version === 'gallery' ? 'View Project' : 'View Case Study'} <ArrowUpRight size={18} />
          </span>
        </div>
      </CoverLink>
      {featured && project.images.length > 1 && (
        <div className="print-strip" role="group" aria-label={`${project.title} previews`}>
          {project.images.slice(0, 4).map((image, i) => (
            <button
              type="button"
              key={image}
              aria-label={`Preview ${project.title} image ${i + 1}`}
              aria-pressed={i === preview}
              title={descriptions[image]}
              onClick={() => setPreview(i)}
            >
              <Photo image={image} small={i > 0} />
            </button>
          ))}
        </div>
      )}
      {version !== 'related' && (
        <button
          className="quick-look"
          type="button"
          aria-label={`Quick view ${project.title}`}
          title="Quick view"
          aria-haspopup="dialog"
          onClick={() => setViewing(true)}
        >
          <Expand size={18} />
        </button>
      )}
      {version === 'gallery' && <ProjectActions project={project} />}
      {viewing && (
        <ImageLightbox
          images={project.images}
          start={preview}
          title={project.title}
          onClose={() => setViewing(false)}
          projectUrl={url}
          workQuery={workQuery}
        />
      )}
    </article>
  );
}

export function ProjectGallery({
  entries,
  list = false,
  related = false,
}: {
  entries: Project[];
  list?: boolean;
  related?: boolean;
}) {
  return (
    <div className={list ? 'project-list' : 'project-grid'}>
      {entries.map((project, i) => (
        <ProjectCard
          key={project.slug}
          project={project}
          index={i}
          version={related ? 'related' : 'gallery'}
        />
      ))}
    </div>
  );
}

function FeaturedProject({ project, index }: CardProps) {
  return <ProjectCard project={project} index={index} version="featured" />;
}

export function SelectedWork() {
  const { featured } = usePortfolio();
  const selection = selectedProjects(featured);
  return (
    <section className="page-width section-space selected-work" id="selected">
      <SectionHeader title={featured.length ? 'Selected work' : 'Recent work'} count={selection.length}>
        <TextLink to="/work">View all work</TextLink>
      </SectionHeader>
      <div className="selected-grid">
        {selection.map((project, i) => (
          <FeaturedProject key={project.slug} project={project} index={i} />
        ))}
      </div>
      <p className="sample-note mt-12">Concept projects for fictional clients.</p>
    </section>
  );
}
