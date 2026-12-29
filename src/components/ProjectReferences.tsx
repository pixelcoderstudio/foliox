import { useState } from 'react';
import { Check, Heart, Plus, X } from 'lucide-react';
import { usePortfolio } from '@/context/PortfolioContext';
import { projects, type Project } from '@/data/projects';
import { Photo } from './Elements';
import { Modal } from './Modal';

const limit = 3;
type ReferenceProps = { selected: Project[]; onChange: (value: Project[]) => void };

function ReferencePicker({ selected, onChange, close }: ReferenceProps & { close: () => void }) {
  const { favorites } = usePortfolio();
  const [choice, setChoice] = useState(selected);
  const saved = (project: Project) => favorites.includes(project.slug);
  const choices = [...projects].sort((a, b) => Number(saved(b)) - Number(saved(a)));

  function toggle(project: Project) {
    if (choice.includes(project)) setChoice(choice.filter((item) => item !== project));
    else if (choice.length < limit) setChoice([...choice, project]);
  }

  return (
    <Modal label="Choose project references" className="reference-picker" onClose={close}>
      <div className="picker-heading">
        <h2 className="subheading">Choose references</h2>
        <p className="body-copy">
          Add up to {limit} projects to your brief.{favorites.length ? ' Your favorites are first.' : ''}
        </p>
      </div>
      <div className="picker-list">
        {choices.map((project) => {
          const checked = choice.includes(project);
          return (
            <button
              key={project.slug}
              type="button"
              aria-pressed={checked}
              disabled={!checked && choice.length === limit}
              onClick={() => toggle(project)}
            >
              <Photo image={project.images[0]} small />
              <span>
                {project.title}
                {saved(project) && <Heart aria-label="Favorite" size={14} fill="currentColor" />}
                <small>{project.category}</small>
              </span>
              <span className="picker-check">{checked ? <Check size={18} /> : <Plus size={18} />}</span>
            </button>
          );
        })}
      </div>
      <div className="picker-foot">
        <span aria-live="polite">
          {choice.length} of {limit} selected
        </span>
        <button
          type="button"
          className="action"
          onClick={() => {
            onChange(choice);
            close();
          }}
        >
          Apply selection <Check size={18} />
        </button>
      </div>
    </Modal>
  );
}

export function ReferenceList({
  selected,
  onChange,
}: {
  selected: Project[];
  onChange?: ReferenceProps['onChange'];
}) {
  return (
    <ul className="reference-list">
      {selected.map((project) => (
        <li key={project.slug}>
          <Photo image={project.images[0]} eager small />
          <span>
            {project.title}
            <small>{project.category}</small>
          </span>
          {onChange && (
            <button
              type="button"
              onClick={() => onChange(selected.filter((item) => item !== project))}
              aria-label={`Remove ${project.title} from brief`}
            >
              <X size={19} />
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}

export function ProjectReferences({ selected, onChange }: ReferenceProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="field-wide references">
      <div className="reference-label">
        <h3>
          Visual references <span>(optional)</span>
        </h3>
        <button type="button" className="compact-button" onClick={() => setOpen(true)} aria-haspopup="dialog">
          <Plus size={17} /> {selected.length ? 'Edit selection' : 'Add projects'}
        </button>
      </div>
      {!!selected.length && <ReferenceList selected={selected} onChange={onChange} />}
      {open && <ReferencePicker selected={selected} onChange={onChange} close={() => setOpen(false)} />}
    </div>
  );
}
