import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, ChevronDown, Download, Printer, RotateCcw } from 'lucide-react';
import { type Project } from '@/data/projects';
import { ProjectReferences, ReferenceList } from './ProjectReferences';
import { services } from '@/data/services';
import { emailPattern } from '@/utils/appearance';
import { downloadFile } from '@/utils/download';
import { useToast } from '@/context/ToastContext';

const types = [...services.map((service) => service.title), 'Custom project', 'Other'];
const budgets = [
  'Under $2,500',
  '$2,500 to $5,000',
  '$5,000 to $10,000',
  '$10,000 to $25,000',
  'Over $25,000',
  'Not sure yet',
];
const timelines = [
  'As soon as possible',
  'Within 1 month',
  '1 to 3 months',
  '3 to 6 months',
  'More than 6 months',
  'Flexible',
];
const empty = { name: '', email: '', company: '', project: '', budget: '', timeline: '', description: '' };
const minimum = 20;
const maximum = 1500;
type Inquiry = typeof empty;
type Field = keyof Inquiry;
type Errors = Partial<Record<Field, string>>;

function validate(form: Inquiry) {
  const errors: Errors = {};
  if (!form.name.trim()) errors.name = 'Enter your name.';
  if (!form.email.trim()) errors.email = 'Enter your email address.';
  else if (!emailPattern.test(form.email.trim())) errors.email = 'Use a valid email, like name@example.com.';
  if (!form.project) errors.project = 'Choose a project type.';
  if (!form.budget) errors.budget = 'Choose a budget or select Not sure yet.';
  if (!form.timeline) errors.timeline = 'Choose a timeline or select Flexible.';
  if (form.description.trim().length < minimum)
    errors.description = `Describe your project in at least ${minimum} characters.`;
  return errors;
}

function downloadBrief(form: Inquiry, references: Project[]) {
  const brief = [
    'FolioX / Demo project inquiry (not sent)',
    '',
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Company or brand: ${form.company || 'Not provided'}`,
    `Project: ${form.project}`,
    `Budget: ${form.budget}`,
    `Timeline: ${form.timeline}`,
    '',
    'Description',
    form.description,
    ...(references.length
      ? [
          '',
          'Visual references',
          ...references.map((item) => `${item.title}: ${location.origin}/work/${item.slug}`),
        ]
      : []),
  ].join('\n');
  downloadFile('FolioX-project-brief.txt', brief, 'text/plain');
}

export default function ContactForm({ project, reference }: { project: string; reference?: Project }) {
  const [form, setForm] = useState<Inquiry>({ ...empty, project: types.includes(project) ? project : '' });
  const [references, setReferences] = useState<Project[]>(reference ? [reference] : []);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const notify = useToast();

  function update(field: Field, value: string) {
    const next = { ...form, [field]: value };
    setForm(next);
    if (errors[field]) setErrors({ ...errors, [field]: validate(next)[field] });
  }

  function focusFirst(selector: string) {
    requestAnimationFrame(() => container.current?.querySelector<HTMLElement>(selector)?.focus());
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const issues = validate(form);
    setErrors(issues);
    if (Object.keys(issues).length) {
      focusFirst('[aria-invalid="true"]');
      return;
    }
    setSubmitted(true);
    focusFirst('h2');
  }

  function reset() {
    setForm(empty);
    setReferences([]);
    setErrors({});
    setSubmitted(false);
    focusFirst('#contact-name');
    notify('Inquiry form cleared');
  }

  function field(id: Field, label: string, placeholder: string, options?: string[]) {
    const error = errors[id];
    const props = {
      id: `contact-${id}`,
      name: id,
      required: id !== 'company',
      value: form[id],
      'aria-invalid': !!error,
      'aria-describedby': error ? `error-${id}` : id === 'description' ? 'description-count' : undefined,
    };
    return (
      <div className={`field ${error ? 'invalid' : ''} ${id === 'description' ? 'field-wide' : ''}`}>
        <label htmlFor={props.id}>
          {label}
          {id === 'company' && <span> (optional)</span>}
        </label>
        {id === 'description' ? (
          <textarea
            {...props}
            placeholder={placeholder}
            rows={5}
            maxLength={maximum}
            minLength={minimum}
            onChange={(e) => update(id, e.target.value)}
          />
        ) : options ? (
          <div className="select-wrap">
            <select
              {...props}
              className={form[id] ? '' : 'unselected'}
              onChange={(e) => update(id, e.target.value)}
            >
              <option value="">{placeholder}</option>
              {options.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            <ChevronDown size={17} />
          </div>
        ) : (
          <input
            {...props}
            placeholder={placeholder}
            type={id === 'email' ? 'email' : 'text'}
            maxLength={id === 'email' ? 254 : 100}
            autoComplete={id === 'company' ? 'organization' : id}
            onChange={(e) => update(id, e.target.value)}
          />
        )}
        {id === 'description' && (
          <div className="description-count" id="description-count">
            <span>Min. {minimum} characters</span>
            <span>
              {form.description.length} / {maximum}
            </span>
          </div>
        )}
        {error && (
          <p id={`error-${id}`} role="alert" className="field-error">
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="contact-panel" ref={container}>
      {submitted ? (
        <div className="demo-confirmation rise-in" role="status">
          <Check size={42} />
          <h2 tabIndex={-1} className="subheading">
            Demo inquiry complete.
          </h2>
          <p className="body-copy">
            Your brief passed validation. This is a frontend demo: no email was sent and your details
            haven&rsquo;t been stored. Download a copy before leaving this page.
          </p>
          <dl>
            <div>
              <dt>From</dt>
              <dd>
                {form.name}
                <br />
                {form.email}
              </dd>
            </div>
            {form.company.trim() && (
              <div>
                <dt>Company</dt>
                <dd>{form.company}</dd>
              </div>
            )}
            <div>
              <dt>Project</dt>
              <dd>{form.project}</dd>
            </div>
            <div>
              <dt>Budget</dt>
              <dd>{form.budget}</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>{form.timeline}</dd>
            </div>
            <div className="brief-description">
              <dt>Description</dt>
              <dd>{form.description}</dd>
            </div>
            {!!references.length && (
              <div className="brief-description">
                <dt>Visual references</dt>
                <dd>
                  <ReferenceList selected={references} />
                </dd>
              </div>
            )}
          </dl>
          <div className="flex flex-wrap gap-x-6 gap-y-4 items-center">
            <button className="action" onClick={() => downloadBrief(form, references)}>
              Download brief <Download />
            </button>
            {typeof window.print === 'function' && (
              <button className="compact-button" onClick={() => window.print()}>
                <Printer size={17} />
                Print brief
              </button>
            )}
            <button
              className="text-link"
              onClick={() => {
                setSubmitted(false);
                focusFirst('#contact-name');
              }}
            >
              Edit brief
            </button>
            <button className="compact-button" onClick={reset}>
              Start over <RotateCcw size={15} />
            </button>
          </div>
        </div>
      ) : (
        <form className="inquiry-form" aria-label="Project inquiry" noValidate onSubmit={submit}>
          <h2 className="sr-only">Project inquiry</h2>
          <div className="field-grid">
            {field('name', 'Name', 'Your name')}
            {field('email', 'Email', 'you@example.com')}
            {field('company', 'Company or brand', 'Company name')}
            {field('project', 'Project type', 'Select a service', types)}
            {field('budget', 'Estimated budget', 'Select a budget (USD)', budgets)}
            {field('timeline', 'Project timeline', 'Select a timeline', timelines)}
            {field(
              'description',
              'Project description',
              "Tell me what you have in mind, who it's for and what a good result would look like.",
            )}
            <ProjectReferences selected={references} onChange={setReferences} />
          </div>
          <div className="form-actions">
            <button className="action" type="submit">
              Submit inquiry <ArrowUpRight />
            </button>
            <button className="compact-button" type="button" onClick={reset}>
              Clear form <RotateCcw size={15} />
            </button>
          </div>
          <p className="sample-note mt-5">Demo form only. No email will be sent or inquiry stored.</p>
        </form>
      )}
    </div>
  );
}
