import { PageHeading, SectionHeader, TextLink } from '@/components/Elements';
import { ExpertisePreview } from '@/components/Skills';
import { Qualifications, Timeline } from '@/components/Timeline';
import DemoCV from '@/components/DemoCV';
import { achievements, timeline } from '@/data/career';
import { usePage } from '@/hooks/usePage';

export default function Experience() {
  usePage(
    'Experience',
    'A sample career in print, digital products and independent creative practice. Explore the timeline and download a demo CV.',
  );
  return (
    <>
      <div className="page-width">
        <PageHeading title="Experience">
          A path from print production to independent practice. This timeline and its achievements are
          fictional demo content.
        </PageHeading>
        <section className="end-space">
          <h2 className="sr-only">Work history</h2>
          <Timeline />
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 mt-10">
            <DemoCV />
            <TextLink to="/work">Freelance projects</TextLink>
          </div>
        </section>
      </div>
      <div className="surface-section">
        <Qualifications />
      </div>
      <section className="page-width section-space">
        <SectionHeader title="Highlights" />
        <div className="career-highlights">
          <span className="sample-note">
            Sample professional achievements
            <br />
            {timeline[timeline.length - 1].years.slice(0, 4)} to present
          </span>
          <ul>
            {achievements.map(([year, detail]) => (
              <li key={year} data-reveal>
                <span className="kicker">{year}</span>
                <p className="lead">{detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ExpertisePreview />
    </>
  );
}
