import { useRef, useState, type FormEvent } from 'react';
import { Check, ChevronDown, Download, Eye, Monitor, RotateCcw, Smartphone } from 'lucide-react';
import { usePortfolio, type SampleEdits } from '@/context/PortfolioContext';
import { useTheme } from '@/context/ThemeContext';
import { defaultProfile, socialNames, socialNetworks, type Profile, type Theme } from '@/data/profile';
import { isWebAddress, palette } from '@/utils/appearance';
import {
  accentPattern,
  textLimits,
  validateProfile,
  type TextKey,
  type Messages,
  type Settings,
} from '@/utils/settings';
import { reducedMotion, usePage } from '@/hooks/usePage';
import { Availability } from '@/layouts/SiteLayout';
import { Modal } from '@/components/Modal';
import HeroSection from '@/components/HeroSection';
import { TextLink } from '@/components/Elements';
import SampleEditor from '@/components/SampleEditor';
import PortraitEditor from '@/components/PortraitEditor';
import FeaturedEditor from '@/components/FeaturedEditor';
import SettingsFile from '@/components/SettingsFile';
import { initialFeatured } from '@/data/projects';
import { Wordmark } from '@/components/Wordmark';
import { faviconSVG, faviconURL } from '@/assets/identity';
import { downloadFile } from '@/utils/download';

function LivePreview({ draft, theme, dirty }: { draft: Profile; theme: Theme; dirty: boolean }) {
  const [mobile, setMobile] = useState(false);
  return (
    <section id="preview" className="live-preview" aria-label="Live preview">
      <div className="preview-label">
        <div className="device-choice" role="group" aria-label="Preview size">
          <h2 className="kicker">Live preview</h2>
          <button
            type="button"
            aria-pressed={!mobile}
            aria-label="Desktop preview"
            title="Desktop preview"
            onClick={() => setMobile(false)}
          >
            <Monitor size={18} />
          </button>
          <button
            type="button"
            aria-pressed={mobile}
            aria-label="Mobile preview"
            title="Mobile preview"
            onClick={() => setMobile(true)}
          >
            <Smartphone size={18} />
          </button>
        </div>
        {dirty ? (
          <span className="sample-note">Unsaved changes</span>
        ) : (
          <TextLink to="/">View homepage</TextLink>
        )}
      </div>
      <div
        className={`preview-paper ${mobile ? 'preview-narrow' : ''}`}
        data-theme={theme}
        style={palette(draft.accent, theme)}
      >
        <div className="preview-top">
          <Wordmark />
          <Availability available={draft.available} />
        </div>
        <div inert>
          <HeroSection profile={draft} theme={theme} preview mobilePreview={mobile} />
        </div>
        <div className="preview-bottom">
          <span>{draft.email}</span>
          {socialNetworks.map(
            (key) =>
              isWebAddress(draft[key]) && (
                <a key={key} href={draft[key]} target="_blank" rel="noreferrer">
                  {socialNames[key]}
                </a>
              ),
          )}
        </div>
      </div>
    </section>
  );
}

export default function Customize() {
  usePage(
    'Customize FolioX',
    'A local template customization demo for FolioX. Preview your profile, choose a theme and edit sample portfolio content in this browser.',
  );
  const { profile, edits, featured, saveChanges, reset } = usePortfolio();
  const { theme } = useTheme();
  const [draft, setDraft] = useState(profile);
  const [draftEdits, setDraftEdits] = useState<SampleEdits>(edits);
  const [selected, setSelected] = useState(featured);
  const [selectedTheme, setSelectedTheme] = useState<Theme | null>(null);
  const [errors, setErrors] = useState<Messages>({});
  const [confirm, setConfirm] = useState(false);
  const editor = useRef<HTMLFormElement>(null);
  const previewTheme = selectedTheme ?? theme;
  const color = accentPattern.test(draft.accent) ? draft.accent : profile.accent;
  const dirty =
    (Object.keys(profile) as (keyof Profile)[]).some((key) => draft[key] !== profile[key]) ||
    previewTheme !== theme ||
    selected.join() !== featured.join() ||
    JSON.stringify(draftEdits) !== JSON.stringify(edits);

  function update<K extends keyof Profile>(key: K, value: Profile[K]) {
    const next = { ...draft, [key]: value };
    setDraft(next);
    if (errors[key]) setErrors({ ...errors, [key]: validateProfile(next)[key] });
  }

  function importDraft(data: Settings) {
    setErrors({});
    setDraft(data.profile);
    setDraftEdits(data.edits);
    setSelected(data.featured);
    setSelectedTheme(data.theme);
    requestAnimationFrame(() => {
      editor.current?.querySelector<HTMLInputElement>('#demo-name')?.focus({ preventScroll: true });
      editor.current?.scrollIntoView({ behavior: reducedMotion() ? 'instant' : 'smooth' });
    });
  }

  function save(event: FormEvent) {
    event.preventDefault();
    const issues = validateProfile(draft);
    setErrors(issues);
    if (Object.keys(issues).length) {
      requestAnimationFrame(() =>
        editor.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
      );
      return;
    }
    const clean = { ...draft };
    for (const key of Object.keys(textLimits) as TextKey[]) clean[key] = clean[key].trim();
    const clients = Object.fromEntries(
      Object.entries(draftEdits.clients).map(([slug, client]) => [slug, client.trim()]),
    );
    const changes = { ...draftEdits, clients };
    setDraft(clean);
    setDraftEdits(changes);
    setSelectedTheme(null);
    saveChanges(clean, previewTheme, changes, selected);
  }

  function resetDemo() {
    reset();
    setDraft(defaultProfile);
    setDraftEdits({ clients: {}, dates: {}, levels: {} });
    setSelected(initialFeatured);
    setErrors({});
    setSelectedTheme(null);
    setConfirm(false);
  }

  function textField(key: TextKey, label: string, rows = 0) {
    const isSocial = socialNetworks.some((name) => name === key);
    const attr = {
      id: `demo-${key}`,
      name: key,
      value: draft[key],
      maxLength: textLimits[key],
      required: !isSocial,
      'aria-invalid': !!errors[key],
      'aria-describedby': errors[key] ? `error-${key}` : undefined,
    };
    return (
      <div className={`field ${errors[key] ? 'invalid' : ''}`} key={key}>
        <label htmlFor={attr.id}>{label}</label>
        {rows ? (
          <textarea {...attr} rows={rows} onChange={(e) => update(key, e.target.value)} />
        ) : (
          <input
            {...attr}
            type={isSocial ? 'url' : key === 'email' ? 'email' : 'text'}
            onChange={(e) => update(key, e.target.value)}
          />
        )}
        {errors[key] && (
          <p className="field-error" id={`error-${key}`} role="alert">
            {errors[key]}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="page-width builder end-space">
      <div className="builder-heading">
        <h1 className="display rise-in">
          Customize FolioX<span className="accent">.</span>
        </h1>
        <p className="body-copy">
          Template customization demo, not a CMS. Changes are saved only in this browser.
        </p>
      </div>
      <form className="editor-layout" onSubmit={save} ref={editor} noValidate>
        <div className="editor-inputs">
          <fieldset>
            <legend className="subheading">Profile</legend>
            {textField('name', 'Display name')}
            {textField('title', 'Professional title')}
            {textField('location', 'Location')}
            {textField('headline', 'Hero headline', 2)}
            {textField('bio', 'Short biography', 4)}
            <div className="field">
              <label htmlFor="demo-status">Availability status</label>
              <div className="select-wrap">
                <select
                  id="demo-status"
                  value={String(draft.available)}
                  onChange={(e) => update('available', e.target.value === 'true')}
                >
                  <option value="true">Available for work</option>
                  <option value="false">Currently booked</option>
                </select>
                <ChevronDown size={17} />
              </div>
            </div>
          </fieldset>
          <PortraitEditor draft={draft} update={update} />
          <fieldset>
            <legend className="subheading">Appearance</legend>
            <div className="appearance-fields">
              <div className={`field ${errors.accent ? 'invalid' : ''}`}>
                <label htmlFor="demo-accent">Accent color</label>
                <div className="color-control">
                  <input
                    id="demo-accent"
                    type="color"
                    value={color}
                    onChange={(e) => update('accent', e.target.value.toUpperCase())}
                  />
                  <input
                    aria-label="Accent hex code"
                    value={draft.accent}
                    maxLength={7}
                    spellCheck={false}
                    onChange={(e) => update('accent', e.target.value)}
                    aria-invalid={!!errors.accent}
                    aria-describedby={errors.accent ? 'color-error' : undefined}
                  />
                </div>
                {errors.accent && (
                  <p role="alert" id="color-error" className="field-error">
                    {errors.accent}
                  </p>
                )}
              </div>
              <div className="field">
                <label htmlFor="demo-theme">Theme preference</label>
                <div className="select-wrap">
                  <select
                    id="demo-theme"
                    value={previewTheme}
                    onChange={(e) => setSelectedTheme(e.target.value as Theme)}
                  >
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                  </select>
                  <ChevronDown size={17} />
                </div>
              </div>
            </div>
            <div className="favicon-preview">
              <img width={40} height={40} src={faviconURL(color)} alt="FolioX favicon preview" />
              <div>
                <span className="sample-note">Your tab icon follows the saved accent color.</span>
                <button
                  className="compact-button"
                  type="button"
                  disabled={color !== draft.accent}
                  onClick={() => downloadFile('favicon.svg', faviconSVG(color), 'image/svg+xml')}
                >
                  Download favicon <Download size={16} />
                </button>
              </div>
            </div>
          </fieldset>
          <fieldset>
            <legend className="subheading">Contact & social links</legend>
            {textField('email', 'Contact email')}
            {socialNetworks.map((key) => textField(key, `${socialNames[key]} URL`))}
            <p className="sample-note">
              Use full links including https://. Leave a social field blank to hide the link.
            </p>
          </fieldset>
          <FeaturedEditor selected={selected} onChange={setSelected} />
          <SampleEditor edits={draftEdits} onChange={setDraftEdits} />
          <SettingsFile
            current={{ profile: draft, theme: previewTheme, edits: draftEdits, featured: selected }}
            onImport={importDraft}
          />
        </div>
        <div className="editor-right">
          <LivePreview draft={{ ...draft, accent: color }} theme={previewTheme} dirty={dirty} />
          <div className="form-actions">
            <button className="action" type="submit">
              Save changes <Check />
            </button>
            <button className="compact-button" type="button" onClick={() => setConfirm(true)}>
              Reset demo content <RotateCcw size={15} />
            </button>
            <a
              href={`${location.pathname}${location.search}#preview`}
              aria-label="Jump to live preview"
              className="jump-preview"
            >
              <Eye size={19} />
            </a>
          </div>
        </div>
      </form>
      {confirm && (
        <Modal label="Reset demo content" onClose={() => setConfirm(false)}>
          <h2 className="subheading">Restore the demo?</h2>
          <p className="body-copy my-6">
            This resets your profile, portrait, theme, sample edits, featured projects and favorites in this
            browser. Unsaved edits will also be lost.
          </p>
          <div className="form-actions">
            <button className="action" onClick={resetDemo}>
              Restore defaults <RotateCcw />
            </button>
            <button className="compact-button" onClick={() => setConfirm(false)}>
              Cancel
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
