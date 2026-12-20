import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { TEMPLATES, CATEGORIES } from '@/services/mockData';
import { usePromptStore } from '@/store/usePromptStore';

export function TemplatesPage() {
  const { addToast } = usePromptStore();
  const [selectedCat, setSelectedCat] = useState('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visible = selectedCat === 'All' ? TEMPLATES : TEMPLATES.filter((t) => t.category === selectedCat);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Templates Library</h1>
        <p className="text-sm text-textSecondary mt-1">Start faster with battle-tested prompt blueprints.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {['All', ...CATEGORIES.slice(0, 6)].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCat(cat)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
              selectedCat === cat
                ? 'border-primary bg-primary/20 text-highlight'
                : 'border-border bg-secondary text-textSecondary hover:text-textPrimary'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.map((tpl) => (
          <div key={tpl.id} className="rounded-2xl border border-border bg-secondary p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-[11px] text-textMuted mb-2">
                <span>{tpl.category}</span>
                <span className="text-emerald-400 font-semibold">{tpl.score}/100</span>
              </div>
              <h3 className="text-sm font-semibold text-textPrimary">{tpl.title}</h3>
              <p className="mt-1.5 text-xs text-textSecondary">{tpl.description}</p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-3">
              <span className="text-[11px] text-textMuted">{tpl.uses} uses</span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(tpl.prompt);
                  setCopiedId(tpl.id);
                  addToast('Template copied to clipboard!');
                  setTimeout(() => setCopiedId(null), 1500);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1 text-xs hover:text-textPrimary"
              >
                {copiedId === tpl.id ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedId === tpl.id ? 'Copied' : 'Use Template'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
