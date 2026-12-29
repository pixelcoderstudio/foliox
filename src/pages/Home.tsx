import { usePortfolio } from '@/context/PortfolioContext';
import { useTheme } from '@/context/ThemeContext';
import { usePage } from '@/hooks/usePage';
import HeroSection from '@/components/HeroSection';
import { SelectedWork } from '@/components/Projects';
import { Asterisk, Photo, SectionHeader, TextLink } from '@/components/Elements';
import { JournalPreviews } from '@/components/Journal';
import { CreativeProcess, ServicePreview } from '@/components/Services';
import { ExpertisePreview } from '@/components/Skills';
import { Timeline } from '@/components/Timeline';
import { TestimonialFeature } from '@/components/Testimonials';

export default function Home() {
  const { theme } = useTheme();
  const { profile } = usePortfolio();
  usePage(`${profile.name}, ${profile.title}`, profile.bio);
  return (
    <>
      <HeroSection profile={profile} theme={theme} />
      <SelectedWork />
      <section className="statement-section">
        <div className="page-width section-space studio-intro">
          <Photo image="workspace" />
          <div data-reveal>
            <p className="kicker">
              <Asterisk /> About {profile.name}
            </p>
            <h2>I want the things I make to still feel right once the novelty wears off.</h2>
            <p className="body-copy">
              My practice began in a print shop. Today I bring that same attention to type, materials and
              rhythm to brands and digital products.
            </p>
            <TextLink to="/about">More about me</TextLink>
          </div>
        </div>
      </section>
      <ServicePreview />
      <ExpertisePreview />
      <div className="surface-section">
        <CreativeProcess />
      </div>
      <section className="page-width section-space">
        <SectionHeader title="Experience">
          <TextLink to="/experience">Full timeline</TextLink>
        </SectionHeader>
        <Timeline preview />
        <p className="sample-note mt-5">Fictional work history for this portfolio demo.</p>
      </section>
      <TestimonialFeature home />
      <JournalPreviews />
    </>
  );
}
