import { useSearchParams } from 'react-router';
import { usePortfolio } from '@/context/PortfolioContext';
import { projects } from '@/data/projects';
import { Availability, SocialLinks } from '@/layouts/SiteLayout';
import { usePage } from '@/hooks/usePage';
import { Asterisk, EmailContact } from '@/components/Elements';
import ContactForm from '@/components/ContactForm';

export default function Contact() {
  const { profile } = usePortfolio();
  const [params] = useSearchParams();
  const project = params.get('service') || '';
  const reference = projects.find((item) => item.slug === params.get('reference'));
  usePage(
    'Contact',
    `Plan a project with ${profile.name}. Explore a demo inquiry for design, branding or frontend development.`,
  );
  return (
    <div className="page-width contact-page end-space">
      <div className="contact-heading">
        <h1 className="rise-in">
          HAVE A GOOD IDEA?
          <br /> LET&apos;S MAKE IT REAL<span className="accent">.</span>
        </h1>
        <Asterisk />
      </div>
      <div className="contact-layout ruled">
        <section className="contact-info">
          <h2 className="sr-only">Contact details</h2>
          <Availability available={profile.available} />
          <p className="lead">
            Tell me a little about your project. What are you making, and who do you want to reach?
          </p>
          <EmailContact email={profile.email} />
          <SocialLinks />
        </section>
        <ContactForm project={project} reference={reference} key={`${project}-${reference?.slug}`} />
      </div>
    </div>
  );
}
