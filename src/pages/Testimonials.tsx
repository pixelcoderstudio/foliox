import { PageHeading, SectionHeader } from '@/components/Elements';
import { TestimonialCard, TestimonialFeature } from '@/components/Testimonials';
import { testimonials } from '@/data/career';
import { usePage } from '@/hooks/usePage';

export default function Testimonials() {
  usePage(
    'Testimonials',
    'Fictional sample client feedback for the FolioX template. These quotes are for demonstration only.',
  );
  return (
    <>
      <div className="page-width">
        <PageHeading title="Testimonials">
          These names, roles and testimonials are fictional examples for the FolioX demo, not verified
          endorsements.
        </PageHeading>
      </div>
      <TestimonialFeature />
      <section className="page-width section-space">
        <SectionHeader title="Sample feedback" count={testimonials.length} />
        <div className="testimonial-grid">
          {testimonials.map((entry, i) => (
            <TestimonialCard entry={entry} key={entry.name} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
