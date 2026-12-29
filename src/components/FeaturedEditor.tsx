import { useState } from 'react';
import { ArrowDown, ArrowUp, ChevronDown, GripVertical, Plus, X } from 'lucide-react';
import { projects, selectedProjects } from '@/data/projects';
import { padded } from '@/utils/appearance';
import { Photo } from './Elements';
import { ShowreelButton } from './Showreel';

type Props = { selected: string[]; onChange: (slugs: string[]) => void };

export default function FeaturedEditor({ selected, onChange }: Props) {
  const [moving, setMoving] = useState('');
  const [target, setTarget] = useState('');
  const [message, setMessage] = useState('');
  const choices = projects.filter((project) => !selected.includes(project.slug));

  function move(from: number, to: number) {
    if (from === to || from < 0 || to < 0 || to >= selected.length) return;
    const next = [...selected];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    onChange(next);
    setMessage(`${projects.find((p) => p.slug === item)?.title} moved to position ${to + 1}.`);
  }

  return (
    <details className="featured-editor ruled">
      <summary className="subheading">
        Featured projects <Plus size={24} />
      </summary>
      <p className="sample-note">
        Drag or use the arrows to change the order. The first six appear on the homepage and in its showreel.
      </p>
      <div role="status" className="sr-only">
        {message}
      </div>
      <ol>
        {selected.map((slug, i) => {
          const project = projects.find((p) => p.slug === slug)!;
          return (
            <li
              key={slug}
              draggable
              onDragStart={(event) => {
                event.dataTransfer.effectAllowed = 'move';
                event.dataTransfer.setData('text/plain', slug);
                setMoving(slug);
              }}
              onDragEnd={() => {
                setMoving('');
                setTarget('');
              }}
              onDragOver={(e) => {
                if (moving) {
                  e.preventDefault();
                  setTarget(slug);
                }
              }}
              onDrop={(e) => {
                if (moving) {
                  e.preventDefault();
                  move(selected.indexOf(moving), i);
                  setTarget('');
                }
              }}
              className={`${target === slug ? 'drop-zone' : ''} ${moving === slug ? 'moving' : ''}`}
            >
              <GripVertical className="drag-mark" size={16} />
              <span className="kicker">{padded(i + 1)}</span>
              <Photo image={project.images[0]} small />
              <span className="featured-title">{project.title}</span>
              <button
                type="button"
                aria-label={`Move ${project.title} up`}
                disabled={!i}
                onClick={() => move(i, i - 1)}
              >
                <ArrowUp size={17} />
              </button>
              <button
                type="button"
                aria-label={`Move ${project.title} down`}
                disabled={i === selected.length - 1}
                onClick={() => move(i, i + 1)}
              >
                <ArrowDown size={17} />
              </button>
              <button
                type="button"
                aria-label={`Unfeature ${project.title}`}
                onClick={() => {
                  onChange(selected.filter((id) => id !== slug));
                  setMessage(`${project.title} removed.`);
                }}
              >
                <X size={17} />
              </button>
            </li>
          );
        })}
      </ol>
      {!selected.length && (
        <p className="sample-note mb-5">No featured projects. The homepage shows recent work instead.</p>
      )}
      {choices.length > 0 && (
        <div className="field">
          <div className="select-wrap">
            <select
              value=""
              aria-label="Add a featured project"
              onChange={(event) => {
                const value = event.target.value;
                if (value) {
                  onChange([value, ...selected]);
                  setMessage(`${projects.find((p) => p.slug === value)?.title} added in first position.`);
                }
              }}
            >
              <option value="" disabled>
                Add a featured project
              </option>
              {choices.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.title}
                </option>
              ))}
            </select>
            <ChevronDown size={16} />
          </div>
        </div>
      )}
      <ShowreelButton projects={selectedProjects(selected)} />
    </details>
  );
}
