import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { timeline, certifications, education } from '@/data/career';
import { SectionHeader } from './Elements';

function ExperienceCard({ entry, initialOpen }: { entry: (typeof timeline)[number]; initialOpen: boolean }) {
  const [open, setOpen] = useState(initialOpen);
  const id = useId();
  return (
    <li data-reveal className={`experience-entry ${open ? 'expanded' : ''}`}>
      <h3>
        <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={id}>
          <span className="experience-years">{entry.years}</span>
          <span className="experience-role">{entry.role}</span>
          <span className="experience-company">{entry.company}</span>
          <span className="plus">
            <Plus />
          </span>
        </button>
      </h3>
      <div className="expand-area" inert={!open} id={id}>
        <div>
          <div className="experience-detail">
            <p className="kicker">{entry.place}</p>
            <p className="body-copy">{entry.detail}</p>
          </div>
        </div>
      </div>
    </li>
  );
}

export function Timeline({ preview = false }: { preview?: boolean }) {
  return (
    <ol className="timeline">
      {timeline.slice(0, preview ? 3 : timeline.length).map((entry, index) => (
        <ExperienceCard key={entry.years} entry={entry} initialOpen={!preview && index === 0} />
      ))}
    </ol>
  );
}

export function Qualifications() {
  return (
    <section className="page-width section-space ruled qualifications">
      <SectionHeader title="Education & training" />
      <div className="qual-grid">
        {[education, certifications].map((group, i) => (
          <div key={i} data-reveal>
            <h3 className="kicker">{i ? 'Certifications' : 'Education'}</h3>
            {group.map(([year, subject, place]) => (
              <div className="qualification" key={subject}>
                <span>{year}</span>
                <div>
                  <h4>{subject}</h4>
                  <p>{place}</p>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
      <span className="sample-note mt-6">
        Sample qualifications and institutions for this portfolio demo.
      </span>
    </section>
  );
}
