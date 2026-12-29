import { useState } from 'react';
import { ChevronDown, Plus } from 'lucide-react';
import { projects } from '@/data/projects';
import { articles } from '@/data/articles';
import { skills } from '@/data/career';
import type { SampleEdits } from '@/context/PortfolioContext';

const skillEntries = skills.flatMap((group) => group.items);

type SampleProps = { edits: SampleEdits; onChange: (value: SampleEdits) => void };

export default function SampleEditor({ edits, onChange }: SampleProps) {
  const [project, setProject] = useState(projects[0]);
  const [article, setArticle] = useState(articles[0]);
  const [skill, setSkill] = useState(skillEntries[0]);
  const level = edits.levels[skill.name] ?? skill.level;

  return (
    <details className="sample-editor ruled" id="samples">
      <summary className="subheading">
        Sample content <Plus size={24} />
      </summary>
      <p className="sample-note">
        Pick an item to edit its demo value. Changes to different items are kept together when you save.
      </p>
      <div className="field-grid">
        <div className="field">
          <label htmlFor="sample-project">Project</label>
          <div className="select-wrap">
            <select
              id="sample-project"
              value={project.slug}
              onChange={(e) => setProject(projects[e.target.selectedIndex])}
            >
              {projects.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.title}
                </option>
              ))}
            </select>
            <ChevronDown size={17} />
          </div>
        </div>
        <div className="field">
          <label htmlFor="sample-client">Client name</label>
          <input
            id="sample-client"
            maxLength={64}
            value={edits.clients[project.slug] ?? project.client}
            placeholder={project.client}
            onChange={(e) =>
              onChange({ ...edits, clients: { ...edits.clients, [project.slug]: e.target.value } })
            }
          />
        </div>
        <div className="field">
          <label htmlFor="sample-article">Journal article</label>
          <div className="select-wrap">
            <select
              id="sample-article"
              value={article.slug}
              onChange={(e) => setArticle(articles[e.target.selectedIndex])}
            >
              {articles.map((a) => (
                <option key={a.slug} value={a.slug}>
                  {a.title}
                </option>
              ))}
            </select>
            <ChevronDown size={17} />
          </div>
        </div>
        <div className="field">
          <label htmlFor="sample-date">Publication date</label>
          <input
            id="sample-date"
            type="date"
            min="1000-01-01"
            max="9999-12-31"
            value={edits.dates[article.slug] || article.published}
            onChange={(e) =>
              onChange({ ...edits, dates: { ...edits.dates, [article.slug]: e.target.value } })
            }
          />
        </div>
        <div className="field">
          <label htmlFor="sample-skill">Skill</label>
          <div className="select-wrap">
            <select
              id="sample-skill"
              value={skill.name}
              onChange={(e) => setSkill(skillEntries[e.target.selectedIndex])}
            >
              {skillEntries.map((s) => (
                <option key={s.name}>{s.name}</option>
              ))}
            </select>
            <ChevronDown size={17} />
          </div>
        </div>
        <div className="field">
          <label htmlFor="sample-level">Demo proficiency: {level}%</label>
          <input
            id="sample-level"
            type="range"
            min={0}
            max={100}
            value={level}
            onChange={(e) =>
              onChange({ ...edits, levels: { ...edits.levels, [skill.name]: Number(e.target.value) } })
            }
          />
        </div>
      </div>
    </details>
  );
}
