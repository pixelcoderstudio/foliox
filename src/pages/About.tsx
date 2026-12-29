import { Asterisk, Photo, SectionHeader, TextLink, stagger } from '@/components/Elements';
import DemoCV from '@/components/DemoCV';
import { Qualifications, Timeline } from '@/components/Timeline';
import { ExpertisePreview } from '@/components/Skills';
import { usePortfolio } from '@/context/PortfolioContext';
import { usePage } from '@/hooks/usePage';
import { padded } from '@/utils/appearance';

const values = [
  [
    'Listen closely',
    'The people who live with a problem usually know where to begin. I make space for their experience before proposing a solution.',
  ],
  [
    'Work in the open',
    'I share unfinished ideas, explain trade-offs and invite collaborators into the work while there is still time to change it.',
  ],
  [
    'Design for use',
    'An identity has to survive a rushed deadline. A website has to work with a keyboard. The practical details are part of the idea.',
  ],
];

export default function About() {
  const { profile } = usePortfolio();
  usePage(
    `About ${profile.name}`,
    `Meet ${profile.name}, ${profile.title} in ${profile.location}. A story of print, digital design and building for the web.`,
  );
  return (
    <>
      <div className="page-width about-heading">
        <div className="kicker">About / {profile.title}</div>
        <h1 className="display rise-in">
          I&rsquo;m {profile.name}
          <span className="accent">.</span>
        </h1>
        <div className="about-lead">
          <p className="lead">{profile.bio}</p>
          <div>
            <DemoCV />
            <TextLink to="/contact">Contact me</TextLink>
          </div>
        </div>
      </div>
      <Photo image="workspace" className="about-wide" eager />
      <section className="page-width section-space about-story">
        <h2 className="kicker">My story / {profile.location}</h2>
        <div data-reveal>
          <p className="subheading">
            I learnt to design in a print shop, standing next to a machine that made every decision permanent.
          </p>
          <div className="story-copy body-copy">
            <p>
              My first job involved setting exhibition catalogues and checking the colour of photographs under
              a daylight lamp. I still carry a little of that discipline into the browser. A line break
              matters. So does the space before the next image.
            </p>
            <p>
              Coding the shop&rsquo;s first online archive led me to product design, then to independent
              practice. Today I work with small teams around the world, joining the conversations where an
              idea takes shape and staying through the final build.
            </p>
          </div>
        </div>
      </section>
      <section className="statement-section">
        <div className="page-width section-space" data-reveal>
          <h2 className="kicker">
            <Asterisk /> Design philosophy
          </h2>
          <p>
            The most useful thing a designer can bring to a project is a point of view, held lightly enough to
            change.
          </p>
        </div>
      </section>
      <section className="page-width section-space">
        <SectionHeader title="What I value" />
        <div className="expertise-list">
          {values.map(([title, paragraph], i) => (
            <div key={title} data-reveal style={stagger(i)}>
              <span className="kicker">({padded(i + 1)})</span>
              <h3 className="subheading">{title}</h3>
              <p className="body-copy">{paragraph}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="page-width section-space ruled">
        <SectionHeader title="My journey">
          <TextLink to="/experience">Full experience</TextLink>
        </SectionHeader>
        <Timeline />
        <p className="sample-note mt-5">Fictional work history for this portfolio demo.</p>
      </section>
      <Qualifications />
      <ExpertisePreview />
      <section className="about-interests page-width end-space" data-reveal>
        <Photo image="sculpture" />
        <div>
          <h2 className="section-heading">Off the clock</h2>
          <p className="body-copy">
            I walk cities with a film camera, collect small-run publications and keep a notebook of lettering
            spotted on shopfronts. My favourite studio days often start in a gallery.
          </p>
          <TextLink to="/journal/away-from-the-screen">Read my studio notes</TextLink>
        </div>
      </section>
    </>
  );
}
