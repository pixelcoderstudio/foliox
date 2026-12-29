import { PageHeading, SectionHeader, TextLink } from '@/components/Elements';
import { SkillCategory, ToolGrid } from '@/components/Skills';
import { usePage } from '@/hooks/usePage';

const capabilities = [
  ['Identity in motion', 'Turning a printed mark into a visual language for a whole campaign.', 'phase'],
  [
    'Accessible products',
    'Mapping complex financial information to a simple, readable mobile interface.',
    'orbit',
  ],
  [
    'Editorial development',
    'Building photo essays that load gracefully on small screens and slow connections.',
    'northline',
  ],
];

export default function Skills() {
  usePage(
    'Skills & tools',
    'Explore design, frontend development and creative skills, with sample proficiency values and projects from the portfolio.',
  );
  return (
    <>
      <div className="page-width end-space">
        <PageHeading title="Skills & tools">
          The craft behind the work, from a first type study to a fully responsive interface.
        </PageHeading>
        <SkillCategory />
      </div>
      <div className="surface-section">
        <ToolGrid />
      </div>
      <section className="page-width section-space">
        <SectionHeader title="Featured capabilities" />
        {capabilities.map(([name, detail, slug]) => (
          <div key={slug} className="capability ruled" data-reveal>
            <h3>{name}</h3>
            <p className="body-copy">{detail}</p>
            <TextLink to={`/work/${slug}`}>See project</TextLink>
          </div>
        ))}
      </section>
    </>
  );
}
