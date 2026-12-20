import { useState } from 'react';
import { usePromptStore } from '@/store/usePromptStore';

export function SettingsPage() {
  const { addToast } = usePromptStore();
  const [apiUrl, setApiUrl] = useState(import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1');

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Workspace Settings</h1>
        <p className="text-sm text-textSecondary mt-1">Configure your profile, theme, and Flask backend integration.</p>
      </div>

      <div className="rounded-2xl border border-border bg-secondary p-6 space-y-5">
        <div>
          <label className="block text-xs font-medium text-textSecondary mb-1.5">Flask API Base URL</label>
          <input
            type="text"
            value={apiUrl}
            onChange={(e) => setApiUrl(e.target.value)}
            className="w-full rounded-xl border border-border bg-background/80 px-3.5 py-2.5 text-sm font-mono text-textPrimary focus:border-primary focus:outline-none"
          />
          <p className="mt-1.5 text-[11px] text-textMuted">
            Configured via <code className="text-highlight">VITE_API_BASE_URL</code> in your <code className="text-highlight">.env</code> file. AI provider keys should stay strictly on the Flask backend.
          </p>
        </div>

        <button
          onClick={() => addToast('Settings saved locally!')}
          className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-glow hover:bg-primary-hover transition"
        >
          Save Preferences
        </button>
      </div>
    </div>
  );
}
