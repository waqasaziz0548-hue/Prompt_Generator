import { useState } from 'react';
import { Wand2, Copy, Check, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { promptApi } from '@/services/api';
import { usePromptStore } from '@/store/usePromptStore';
import { SyntaxPromptViewer } from '@/components/ui/SyntaxPromptViewer';

export function OptimizerPage() {
  const { addToast } = usePromptStore();
  const [input, setInput] = useState('Write a blog post about AI tools for developers.');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<Awaited<ReturnType<typeof promptApi.optimize>> | null>(null);

  const handleOptimize = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const data = await promptApi.optimize(input);
      setResult(data);
      addToast('Optimization complete!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Prompt Optimizer</h1>
        <p className="text-sm text-textSecondary mt-1">
          Paste any weak or vague prompt to diagnose missing context and rewrite it into a structured specification.
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-secondary p-5 space-y-4">
        <textarea
          rows={4}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste your existing prompt here..."
          className="w-full rounded-xl border border-border bg-background/80 p-4 text-sm text-textPrimary focus:border-primary focus:outline-none"
        />
        <button
          onClick={handleOptimize}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-glow hover:bg-primary-hover transition disabled:opacity-60"
        >
          <Wand2 className="h-4 w-4" />
          {loading ? 'Analyzing & Optimizing...' : 'Optimize Prompt'}
        </button>
      </div>

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-border bg-secondary p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-textMuted">Score Delta</h2>
                <span className="text-sm font-bold text-emerald-400">
                  {result.scoreBefore} → {result.scoreAfter} (+{result.scoreAfter - result.scoreBefore})
                </span>
              </div>
              <div className="space-y-3 text-xs">
                <div>
                  <div className="font-semibold text-amber-400 flex items-center gap-1.5 mb-1.5">
                    <AlertTriangle className="h-3.5 w-3.5" /> Missing Context
                  </div>
                  <ul className="space-y-1 text-textSecondary list-disc pl-4">
                    {result.missingContext.map((m) => <li key={m}>{m}</li>)}
                  </ul>
                </div>
                <div>
                  <div className="font-semibold text-emerald-400 flex items-center gap-1.5 mb-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Applied Improvements
                  </div>
                  <ul className="space-y-1 text-textSecondary list-disc pl-4">
                    {result.improvements.map((m) => <li key={m}>{m}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-primary/40 bg-secondary p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-highlight">Optimized Output</h2>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(result.optimized);
                  setCopied(true);
                  addToast('Copied optimized prompt!');
                  setTimeout(() => setCopied(false), 1800);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs hover:text-textPrimary"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <div className="rounded-xl border border-border bg-background/90 p-5">
              <SyntaxPromptViewer content={result.optimized} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
