import { useState } from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from 'recharts';
import { Gauge } from 'lucide-react';
import { promptApi } from '@/services/api';
import { QualityMetric } from '@/types';
import { ScoreRing } from '@/components/ui/ScoreRing';

export function AnalyzerPage() {
  const [text, setText] = useState(
    `# ROLE:
You are a Staff Security Engineer.
# CONTEXT:
Audit our Flask REST API for OWASP Top 10 issues.
# OUTPUT FORMAT:
1. Vulnerability table
2. Remediation code snippets.`
  );
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState(88);
  const [metrics, setMetrics] = useState<QualityMetric[]>([
    { label: 'Clarity', score: 92, feedback: 'Clear security review goal.' },
    { label: 'Context', score: 85, feedback: 'Specifies Flask REST API.' },
    { label: 'Specificity', score: 88, feedback: 'References OWASP Top 10.' },
    { label: 'Structure', score: 90, feedback: 'Clean Markdown sections.' },
    { label: 'Constraints', score: 78, feedback: 'Add severity threshold or scope.' },
    { label: 'Output Format', score: 93, feedback: 'Table + code snippets defined.' },
    { label: 'Role Definition', score: 94, feedback: 'Strong expert persona.' },
    { label: 'Completeness', score: 86, feedback: 'Well-balanced prompt.' },
  ]);

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const res = await promptApi.analyze(text);
      setScore(res.score);
      setMetrics(res.metrics);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Prompt Quality Analyzer</h1>
        <p className="text-sm text-textSecondary mt-1">
          Evaluate any prompt across 8 engineering dimensions with actionable diagnostics.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-border bg-secondary p-5 space-y-4">
            <textarea
              rows={8}
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full rounded-xl border border-border bg-background/90 p-4 font-mono text-xs text-textPrimary focus:border-primary focus:outline-none"
            />
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-glow hover:bg-primary-hover transition"
            >
              <Gauge className="h-4 w-4" />
              {loading ? 'Scoring...' : 'Run Quality Analysis'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-border bg-secondary p-6 flex flex-col items-center justify-center">
            <ScoreRing score={score} size={170} strokeWidth={12} />
            <p className="mt-4 text-xs text-textSecondary text-center">
              Overall readiness score for production LLM execution.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-secondary p-4 h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={metrics}>
                <PolarGrid stroke="#273149" />
                <PolarAngleAxis dataKey="label" tick={{ fill: '#94A3B8', fontSize: 10 }} />
                <Radar dataKey="score" stroke="#7C5CFC" fill="#7C5CFC" fillOpacity={0.35} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {metrics.map((m) => (
              <div key={m.label} className="rounded-xl border border-border bg-surface/50 p-3.5">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-semibold text-textPrimary">{m.label}</span>
                  <span className="font-bold text-highlight">{m.score}</span>
                </div>
                <p className="text-[11px] text-textSecondary">{m.feedback}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
