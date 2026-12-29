import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import { PageHeading, SectionHeader, TextLink } from '@/components/Elements';
import { CreativeProcess, inquiryURL, ServiceList } from '@/components/Services';
import { services } from '@/data/services';
import { usePage } from '@/hooks/usePage';

export default function Services() {
  usePage(
    'Services',
    'Explore design and development services, compare deliverables and timelines, or plan a custom commission.',
  );
  return (
    <>
      <section className="page-width end-space">
        <PageHeading title="Services" count={services.length}>
          From a new identity to a working digital product, I can join your team for one stage or lead the
          project from start to finish.
        </PageHeading>
        <h2 className="sr-only">Design and development services</h2>
        <ServiceList />
      </section>
      <div className="surface-section">
        <CreativeProcess />
      </div>
      <section className="page-width section-space">
        <SectionHeader title="Compare services" />
        <table className="service-comparison">
          <caption className="sr-only">Typical deliverables and indicative timelines by service</caption>
          <thead>
            <tr>
              <th>Service</th>
              <th>Best for</th>
              <th>Key deliverable</th>
              <th>Typical timeline</th>
              <th>
                <span className="sr-only">Inquiry</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {services.map((service) => (
              <tr key={service.title}>
                <th scope="row">{service.title}</th>
                <td data-label="Best for">{service.fit}</td>
                <td data-label="Deliverable">{service.deliverables[2]}</td>
                <td data-label="Timeline">{service.time}</td>
                <td>
                  <Link
                    to={inquiryURL(service.title)}
                    aria-label={`Inquire about ${service.title}`}
                    title={`Inquire about ${service.title}`}
                  >
                    <ArrowUpRight />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="custom-project" data-reveal>
          <h2 className="subheading">Need a different mix?</h2>
          <TextLink to={inquiryURL('Custom project')}>Plan a custom project</TextLink>
        </div>
      </section>
    </>
  );
}
