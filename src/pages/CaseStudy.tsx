import { useState } from 'react';
import { useLocation, useParams } from 'react-router';
import { ArrowUpRight, Expand } from 'lucide-react';
import { BackLink, HoverPhoto, SectionHeader, ShareLinks, TextLink } from '@/components/Elements';
import { ImageLightbox } from '@/components/ImageLightbox';
import { ProjectActions, ProjectGallery } from '@/components/Projects';
import { similarProjectURL } from '@/components/Services';
import CoverLink from '@/components/CoverLink';
import { usePortfolio } from '@/context/PortfolioContext';
import { projects, type Project } from '@/data/projects';
import { descriptions } from '@/data/images';
import { usePage } from '@/hooks/usePage';
import NotFound from './NotFound';

type CaseProps = { project: Project; open: (index: number) => void };

function GalleryImage({ project, open, index }: CaseProps & { index: number }) {
  const image = project.images[index];
  return (
    <button
      className="gallery-image"
      onClick={() => open(index)}
      aria-label={`Enlarge image: ${descriptions[image]}`}
    >
      <HoverPhoto image={image} label="Open" eager={!index} />
      <Expand className="expand-icon" size={19} />
    </button>
  );
}

function CaseStudyHero({ project, open }: CaseProps) {
  const { state } = useLocation();
  return (
    <div className="page-width case-hero">
      <div className="detail-toolbar">
        <BackLink to={`/work${state?.workQuery ?? ''}`}>Back to work</BackLink>
        <div className="detail-actions">
          <ProjectActions project={project} />
          <ShareLinks noun="project" title={project.title} />
        </div>
      </div>
      <div className="page-heading">
        <h1 className="display rise-in">{project.title}</h1>
        <div className="page-intro">{project.summary}</div>
      </div>
      <GalleryImage index={0} project={project} open={open} />
    </div>
  );
}

function CaseStudySection({ heading, copy }: { heading: string; copy: string }) {
  return (
    <section data-reveal className="case-section">
      <h2 className="subheading">{heading}</h2>
      <p className="body-copy">{copy}</p>
    </section>
  );
}

function ProjectStory({ project, index }: { project: Project; index: number }) {
  usePage(`${project.title} / ${project.category}`, project.summary);
  const { edits } = usePortfolio();
  const [lightbox, setLightbox] = useState<number | null>(null);
  const credits = [
    ['Client', edits.clients[project.slug] || project.client],
    ['Year', project.year],
    ['Duration', project.duration],
    ['Services', project.services.join(', ')],
    ['Tools', project.tools.join(', ')],
  ];
  const next = projects[(index + 1) % projects.length];
  const related = projects
    .filter((p) => p.slug !== project.slug && p.slug !== next.slug)
    .sort((a, b) => relevance(b) - relevance(a))
    .slice(0, 2);
  function relevance(p: Project) {
    return (
      (p.category === project.category ? 2 : 0) +
      p.services.filter((s) => project.services.includes(s)).length +
      p.tools.filter((tool) => project.tools.includes(tool)).length / 2
    );
  }
  const extraImages = project.images.slice(1);
  return (
    <article className="case-page">
      <CaseStudyHero project={project} open={setLightbox} />
      <div className="page-width">
        <section className="case-overview" data-reveal>
          <div>
            <h2 className="kicker">Project overview</h2>
            <span className="sample-note">Fictional client / Demo case study</span>
          </div>
          <p>{project.overview}</p>
        </section>
        <dl className="case-credits">
          {credits.map(([term, value]) => (
            <div key={term}>
              <dt className="kicker">{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="case-copy">
          <CaseStudySection heading="The challenge" copy={project.challenge} />
          <CaseStudySection heading="Research & discovery" copy={project.discovery} />
        </div>
        <div
          className={`case-gallery ${extraImages.length === 1 ? 'single-image' : ''}`}
          aria-label="Project photographs"
          role="group"
          data-reveal
        >
          {extraImages.slice(0, 2).map((image, i) => (
            <GalleryImage key={image} index={i + 1} project={project} open={setLightbox} />
          ))}
        </div>
        <div className="case-copy">
          <CaseStudySection heading="Creative strategy" copy={project.strategy} />
          <CaseStudySection heading="Design process" copy={project.process} />
        </div>
        {extraImages.slice(2).map((image, i) => (
          <div key={image} className="case-gallery single-image" data-reveal>
            <GalleryImage index={i + 3} project={project} open={setLightbox} />
          </div>
        ))}
        <div className="case-copy">
          <CaseStudySection heading="Final solution" copy={project.solution} />
        </div>
      </div>
      <div className="outcome">
        <div className="page-width case-overview" data-reveal>
          <div className="outcome-side">
            <h2 className="kicker">Sample outcomes</h2>
            <TextLink to={similarProjectURL(project.category, project.slug)}>
              Start a similar project
            </TextLink>
          </div>
          <p>{project.outcome}</p>
        </div>
      </div>
      <section className="page-width section-space">
        <SectionHeader title="Related projects">
          <TextLink to="/work">All work</TextLink>
        </SectionHeader>
        <ProjectGallery entries={related} related />
      </section>
      <CoverLink to={`/work/${next.slug}`} className="next-project page-width ruled">
        <span className="kicker">Next project</span>
        <HoverPhoto image={next.images[0]} label="Next" />
        <span className="section-heading">{next.title}</span>
        <ArrowUpRight />
      </CoverLink>
      {lightbox !== null && (
        <ImageLightbox
          start={lightbox}
          title={project.title}
          images={project.images}
          onClose={() => setLightbox(null)}
        />
      )}
    </article>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const index = projects.findIndex((project) => project.slug === slug);
  return index === -1 ? <NotFound /> : <ProjectStory project={projects[index]} index={index} />;
}
