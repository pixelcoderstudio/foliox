import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { skills, tools } from '@/data/career';
import { usePortfolio } from '@/context/PortfolioContext';
import { padded } from '@/utils/appearance';
import { Counter, SectionHeader, stagger, TextLink } from './Elements';

function SkillIndicator({ item, index }: { item: (typeof skills)[number]['items'][number]; index: number }) {
  const { edits } = usePortfolio();
  const level = edits.levels[item.name] ?? item.level;
  return (
    <li className="skill-line" style={stagger(index)}>
      <div>
        <h3>{item.name}</h3>
        <span aria-hidden="true">
          <Counter value={level} />%
        </span>
      </div>
      <div
        role="meter"
        aria-label={`${item.name} demo proficiency`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={level}
      >
        <div style={{ width: `${level}%` }} />
      </div>
      <p>{item.detail}</p>
    </li>
  );
}

export function SkillCategory() {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const selected = skills[current];

  function navigate(event: KeyboardEvent) {
    const count = skills.length;
    const keys: Record<string, number> = {
      ArrowRight: (current + 1) % count,
      ArrowLeft: (current - 1 + count) % count,
      Home: 0,
      End: count - 1,
    };
    if (keys[event.key] === undefined) return;
    event.preventDefault();
    const next = keys[event.key];
    tabs.current[next]?.focus();
    setCurrent(next);
  }

  return (
    <section className="skills-panel" aria-label="Skills by category">
      <h2 className="sr-only">Skills by category</h2>
      <div className="skill-tabs" role="tablist" aria-label="Skill categories" onKeyDown={navigate}>
        {skills.map(({ title }, i) => (
          <button
            key={title}
            role="tab"
            id={`${id}-${i}`}
            aria-selected={i === current}
            aria-controls={id}
            tabIndex={current === i ? 0 : -1}
            ref={(node) => {
              tabs.current[i] = node;
            }}
            onClick={() => setCurrent(i)}
          >
            {title}
          </button>
        ))}
      </div>
      <div
        id={id}
        aria-labelledby={`${id}-${current}`}
        role="tabpanel"
        tabIndex={0}
        className="skill-details"
      >
        <div>
          <p className="lead" key={current}>
            {selected.description}
          </p>
          <p className="sample-note">
            Editable demo values, not verified qualifications.{' '}
            <TextLink to="/customize">Edit sample content</TextLink>
          </p>
        </div>
        <ul key={selected.title}>
          {selected.items.map((item, index) => (
            <SkillIndicator key={item.name} item={item} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function ToolMark({ tool }: { tool: string }) {
  const shortNames: Record<string, string> = {
    'Adobe Photoshop': 'Ps',
    'Adobe Illustrator': 'Ai',
    'Adobe XD': 'Xd',
    JavaScript: 'JS',
  };
  if (tool === 'Figma')
    return (
      <svg viewBox="0 0 60 60" fill="currentColor" aria-hidden="true">
        <path d="M29 1v18H19a9 9 0 010-18zm2 0h10a9 9 0 010 18H31zM29 21v18H19a9 9 0 010-18zm0 20v8a10 10 0 11-10-8z" />
        <circle cx="40" cy="30" r="9" />
      </svg>
    );
  if (tool === 'React')
    return (
      <svg viewBox="0 0 60 60" fill="none" aria-hidden="true">
        {[0, 60, 120].map((angle) => (
          <ellipse
            key={angle}
            cx="30"
            cy="30"
            rx="28"
            ry="10.5"
            transform={`rotate(${angle} 30 30)`}
            stroke="currentColor"
            strokeWidth="2.6"
          />
        ))}
        <circle cx="30" cy="30" r="5.2" fill="currentColor" />
      </svg>
    );
  if (tool === 'Tailwind CSS')
    return (
      <svg viewBox="0 0 60 60" fill="currentColor" aria-hidden="true">
        <path d="M30 12q-12 0-15 12 4.5-6 10.5-4.5C30 20.6 32 27 40 27q12 0 15-12-4.5 6-10.5 4.5C40 18.4 38 12 30 12ZM17 30Q5 30 2 42q4.5-6 10.5-4.5C17 38.6 19 45 27 45q12 0 15-12-4.5 6-10.5 4.5C27 36.4 25 30 17 30Z" />
      </svg>
    );
  if (tool === 'HTML' || tool === 'CSS')
    return (
      <svg viewBox="0 0 60 60" aria-hidden="true">
        <path d="M5 2h50l-5 50-20 6-20-6z" fill="currentColor" />
        <path
          fill="var(--paper)"
          d={
            tool === 'HTML'
              ? 'M15 12h31l-1 6H22l.5 7h22L43 43l-13 4-13-4-.5-8h6l.4 4 7.1 2 7-2 .7-8H16z'
              : 'M15 12h31l-3 31-13 4-13-4-.7-8h6l.5 4 7.2 2 7-2 .6-8H20l-.5-6H38l.7-7H15.5z'
          }
        />
      </svg>
    );
  return (
    <span aria-hidden="true" className={`letter-mark ${tool === 'JavaScript' ? 'js-mark' : ''}`}>
      {shortNames[tool] ?? tool.slice(0, 2)}
    </span>
  );
}

export function ToolGrid() {
  return (
    <section className="page-width section-space ruled">
      <SectionHeader title="Studio tools" count={tools.length} />
      <ul className="tool-grid">
        {tools.map((tool, index) => (
          <li key={tool} data-reveal style={stagger(index)}>
            <ToolMark tool={tool} />
            {tool}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ExpertisePreview() {
  return (
    <section className="page-width expertise-preview section-space ruled">
      <SectionHeader title="Skills & expertise">
        <TextLink to="/skills">Skills and tools</TextLink>
      </SectionHeader>
      <div className="expertise-list">
        {skills.map((group, i) => (
          <div key={group.title} data-reveal style={stagger(i)}>
            <span className="kicker">({padded(i + 1)})</span>
            <h3 className="subheading">{group.title}</h3>
            <p className="body-copy">{group.items.map((item) => item.name).join(', ')}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
