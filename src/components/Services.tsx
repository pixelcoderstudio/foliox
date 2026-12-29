import { useId, useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { projects } from '@/data/projects';
import { processSteps, services } from '@/data/services';
import { padded } from '@/utils/appearance';
import { HoverPhoto, Photo, SectionHeader, stagger, TextLink } from './Elements';
import CoverLink from './CoverLink';

export const inquiryURL = (title: string) => `/contact?service=${encodeURIComponent(title)}`;

export function similarProjectURL(category: string, slug: string) {
  const disciplines: Record<string, string> = {
    Branding: 'Brand Identity',
    'E-commerce': 'E-commerce Design',
    'Mobile App Design': 'UI/UX Design',
    'Web Development': 'Frontend Development',
    Photography: 'Creative Direction',
    'Digital Products': 'Custom project',
  };
  return `${inquiryURL(disciplines[category] ?? category)}&reference=${encodeURIComponent(slug)}`;
}

function ServiceExample({ slug }: { slug: string }) {
  const project = projects.find((p) => p.slug === slug);
  if (!project) return null;
  return (
    <CoverLink to={`/work/${project.slug}`} className="service-example">
      <HoverPhoto image={project.images[0]} />
      <span key={project.slug} className="example-name">
        {project.title} <ArrowUpRight size={16} />
      </span>
    </CoverLink>
  );
}

export function ServiceCard({
  service,
  index,
  initialOpen = false,
  onHighlight,
}: {
  service: (typeof services)[number];
  index: number;
  initialOpen?: boolean;
  onHighlight?: () => void;
}) {
  const [open, setOpen] = useState(initialOpen);
  const id = useId();
  return (
    <article
      className={`service-row ${open ? 'expanded' : ''}`}
      data-reveal
      onFocus={onHighlight}
      onPointerEnter={onHighlight}
    >
      <h3>
        <button
          id={id}
          className="service-toggle"
          aria-expanded={open}
          aria-controls={`${id}-content`}
          onClick={() => {
            onHighlight?.();
            setOpen(!open);
          }}
        >
          <span className="service-number" aria-hidden="true">
            {padded(index + 1)}
          </span>
          <span className="service-title">{service.title}</span>
          <span className="plus">
            <Plus />
          </span>
        </button>
      </h3>
      <div id={`${id}-content`} aria-labelledby={id} className="expand-area" inert={!open} role="region">
        <div>
          <div className="service-detail">
            <div className="service-overview">
              <p className="lead">{service.description}</p>
              <p className="body-copy">{service.process}</p>
            </div>
            <div>
              <h4 className="kicker">Deliverables</h4>
              <ul className="body-copy">
                {service.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="kicker">Best for</h4>
              <p className="body-copy">{service.fit}</p>
              <TextLink to={inquiryURL(service.title)}>Inquire about this service</TextLink>
            </div>
            {open && !onHighlight && <ServiceExample slug={service.example} />}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ServiceList({ highlight }: { highlight?: (index: number) => void }) {
  return (
    <div className="service-list">
      {services.slice(0, highlight ? 4 : services.length).map((service, i) => (
        <ServiceCard
          key={service.title}
          service={service}
          index={i}
          initialOpen={!highlight && i === 0}
          onHighlight={highlight && (() => highlight(i))}
        />
      ))}
    </div>
  );
}

export function ServicePreview() {
  const [active, setActive] = useState(0);
  return (
    <section className="page-width section-space service-preview">
      <div className="preview-heading">
        <h2 className="section-heading">Services</h2>
        <TextLink to="/services">All services</TextLink>
        <ServiceExample key={active} slug={services[active].example} />
      </div>
      <ServiceList highlight={setActive} />
    </section>
  );
}

export function CreativeProcess() {
  return (
    <section className="page-width process-section section-space">
      <SectionHeader title="Creative process" />
      <div className="process-layout">
        <Photo image="sketch" />
        <ol>
          {processSteps.map(([name, copy], i) => (
            <li key={name} data-reveal style={stagger(i)}>
              <span className="kicker">{padded(i + 1)}</span>
              <div>
                <h3>{name}</h3>
                <p className="body-copy">{copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
