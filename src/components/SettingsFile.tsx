import { useRef, useState } from 'react';
import { ArrowUpRight, Download, Plus, Upload } from 'lucide-react';
import { downloadFile } from '@/utils/download';
import { readSettings, settingsFormat, validateProfile, type Settings } from '@/utils/settings';
import { Modal } from './Modal';

export default function SettingsFile({
  current,
  onImport,
}: {
  current: Settings;
  onImport: (data: Settings) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [incoming, setIncoming] = useState<Settings>();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  function exportFile() {
    if (Object.keys(validateProfile(current.profile)).length) {
      setError('Check your profile fields before exporting.');
      return;
    }
    setError('');
    const file = JSON.stringify({ format: settingsFormat, ...current }, null, 2);
    downloadFile('FolioX-settings.json', file, 'application/json');
  }

  async function importFile(file?: File) {
    if (!file) return;
    setLoading(true);
    setError('');
    try {
      setIncoming(await readSettings(file));
    } catch {
      setError('Could not read this file. Choose a valid FolioX settings JSON file.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <details className="settings-transfer ruled">
      <summary className="subheading">
        Transfer settings <Plus size={24} />
      </summary>
      <p className="sample-note">
        Take your draft to another browser. The file includes your profile, email, portrait, theme, featured
        order and sample edits. Favorites stay private to this browser.
      </p>
      <div className="flex flex-wrap gap-x-6 mt-4">
        <button type="button" className="compact-button" onClick={exportFile}>
          <Download size={16} /> Export settings
        </button>
        <input
          type="file"
          accept="application/json,.json"
          aria-label="FolioX settings file"
          hidden
          ref={input}
          onChange={(e) => {
            void importFile(e.target.files?.[0]);
            e.target.value = '';
          }}
        />
        <button
          type="button"
          className="compact-button"
          onClick={() => input.current?.click()}
          disabled={loading}
        >
          <Upload size={16} /> {loading ? 'Reading file' : 'Import settings'}
        </button>
      </div>
      {error && (
        <p className="field-error mt-4" role="alert">
          {error}
        </p>
      )}
      {incoming && (
        <Modal label="Import settings" onClose={() => setIncoming(undefined)}>
          <h2 className="subheading">Replace draft?</h2>
          <p className="body-copy my-6">
            Load the settings for <strong>{incoming.profile.name}</strong>? This replaces your current draft.
            Nothing is saved until you choose Save changes.
          </p>
          <div className="form-actions">
            <button
              type="button"
              className="action"
              onClick={() => {
                setIncoming(undefined);
                onImport(incoming);
              }}
            >
              Load draft <ArrowUpRight />
            </button>
            <button type="button" className="compact-button" onClick={() => setIncoming(undefined)}>
              Cancel
            </button>
          </div>
        </Modal>
      )}
    </details>
  );
}
