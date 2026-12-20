import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Copy,
  Bookmark,
  RefreshCw,
  History,
  Check,
  Download,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { AI_MODELS, CATEGORIES } from '@/services/mockData';
import { promptApi } from '@/services/api';
import { usePromptStore } from '@/store/usePromptStore';
import { SyntaxPromptViewer } from '@/components/ui/SyntaxPromptViewer';
import { AIModelId } from '@/types';

const STAGES = [
  'Analyzing raw intent & missing context...',
  'Calibrating role definition & constraints...',
  'Structuring output schema for target model...',
  'Scoring prompt clarity & specificity...',
];

export function GeneratorPage() {
  const { activePrompt, addPrompt, toggleSavePrompt, addToast, selectedModel } = usePromptStore();

  const [idea, setIdea] = useState(
    'Build a modern production-ready developer portfolio website with Framer Motion, dark mode toggle, interactive projects grid, and contact form.'
  );
  const [category, setCategory] = useState('Web Development');
  const [model, setModel] = useState<AIModelId>(selectedModel);
  const [complexity, setComplexity] = useState('Advanced / Structured');
  const [tone, setTone] = useState('Technical & Professional');
  const [outputFormat, setOutputFormat] = useState('Code & Structured Markdown');
  const [context, setContext] = useState('');
  const [constraints, setConstraints] = useState('');
  const [showContext, setShowContext] = useState(false);
  const [showConstraints, setShowConstraints] = useState(false);

  const [isGenerating, setIsGenerating] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'generated' | 'optimized' | 'comparison'>('generated');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!idea.trim()) {
      addToast('Please enter a prompt idea first.', 'error');
      return;
    }
    setIsGenerating(true);
    setStageIndex(0);
    const interval = setInterval(() => {
      setStageIndex((prev) => (prev + 1) % STAGES.length);
    }, 350);

    try {
      const result = await promptApi.generate({
        idea,
        category,
        model,
        purpose: 'Production Generation',
        complexity,
        tone,
        outputFormat,
        context,
        constraints,
      });
      addPrompt(result);
      addToast('Prompt forged successfully!');
    } catch {
      addToast('Generation failed. Check API connection.', 'error');
    } finally {
      clearInterval(interval);
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    if (!activePrompt) return;
    navigator.clipboard.writeText(activePrompt.generatedPrompt);
    setCopied(true);
    addToast('Copied to clipboard!');
    setTimeout(() => setCopied(false), 1800);
  };

  const handleExport = () => {
    if (!activePrompt) return;
    const blob = new Blob([activePrompt.generatedPrompt], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activePrompt.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.md`;
    a.click();
    URL.revokeObjectURL(url);
    addToast('Exported prompt as Markdown.');
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* Left Panel: Configuration */}
      <div className="xl:col-span-5 rounded-2xl border border-border bg-secondary p-5 lg:p-6 space-y-4">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-textSecondary">
          Prompt Configuration
        </h2>

        <div>
          <label className="block text-xs font-medium text-textSecondary mb-1.5">Prompt Idea</label>
          <textarea
            rows={4}
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="Describe what you want the AI to build, write, or analyze..."
            className="w-full rounded-xl border border-border bg-background/80 p-3.5 text-sm text-textPrimary placeholder:text-textMuted focus:border-primary focus:outline-none resize-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-textSecondary mb-1.5">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-textPrimary focus:border-primary focus:outline-none"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-textSecondary mb-1.5">Target AI Model</label>
          <select
            value={model}
            onChange={(e) => setModel(e.target.value as AIModelId)}
            className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-textPrimary focus:border-primary focus:outline-none"
          >
            {AI_MODELS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.badge})
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-textSecondary mb-1.5">Complexity</label>
            <select
              value={complexity}
              onChange={(e) => setComplexity(e.target.value)}
              className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-textPrimary focus:border-primary focus:outline-none"
            >
              <option>Concise / Direct</option>
              <option>Intermediate</option>
              <option>Advanced / Structured</option>
              <option>Enterprise / Exhaustive</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-textSecondary mb-1.5">Tone</label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-textPrimary focus:border-primary focus:outline-none"
            >
              <option>Technical & Professional</option>
              <option>Executive & Crisp</option>
              <option>Creative & Engaging</option>
              <option>Educational & Patient</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-textSecondary mb-1.5">Output Format</label>
          <select
            value={outputFormat}
            onChange={(e) => setOutputFormat(e.target.value)}
            className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-textPrimary focus:border-primary focus:outline-none"
          >
            <option>Code & Structured Markdown</option>
            <option>JSON Schema</option>
            <option>Step-by-Step Checklist</option>
            <option>Executive Memo</option>
          </select>
        </div>

        {/* Collapsible Context & Constraints */}
        <div className="space-y-2 pt-1">
          <button
            type="button"
            onClick={() => setShowContext(!showContext)}
            className="flex w-full items-center justify-between rounded-xl border border-border bg-surface/60 px-3.5 py-2.5 text-xs font-medium text-textSecondary hover:text-textPrimary"
          >
            <span>Context & Background (Optional)</span>
            {showContext ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          {showContext && (
            <textarea
              rows={2}
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="Target audience, existing stack, domain background..."
              className="w-full rounded-xl border border-border bg-background/80 p-3 text-xs text-textPrimary focus:border-primary focus:outline-none"
            />
          )}

          <button
            type="button"
            onClick={() => setShowConstraints(!showConstraints)}
            className="flex w-full items-center justify-between rounded-xl border border-border bg-surface/60 px-3.5 py-2.5 text-xs font-medium text-textSecondary hover:text-textPrimary"
          >
            <span>Constraints & Safety Rules</span>
            {showConstraints ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          {showConstraints && (
            <textarea
              rows={2}
              value={constraints}
              onChange={(e) => setConstraints(e.target.value)}
              placeholder="Things to avoid, length limits, accessibility rules..."
              className="w-full rounded-xl border border-border bg-background/80 p-3 text-xs text-textPrimary focus:border-primary focus:outline-none"
            />
          )}
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-[#6366F1] px-4 py-3 text-sm font-semibold text-white shadow-glow hover:opacity-95 transition disabled:opacity-60"
        >
          <Sparkles className={`h-4 w-4 ${isGenerating ? 'animate-pulse' : ''}`} />
          <span>{isGenerating ? 'Forging Prompt...' : 'Generate Prompt'}</span>
          {!isGenerating && (
            <span className="ml-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-medium">
              Ready
            </span>
          )}
        </button>
      </div>

      {/* Right Panel: Workspace */}
      <div className="xl:col-span-7 rounded-2xl border border-border bg-secondary p-5 lg:p-6 min-h-[600px] flex flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-textSecondary">
            Generated Prompt Workspace
          </h2>
          <div className="flex items-center gap-1 rounded-lg bg-background p-1 border border-border">
            {[
              { id: 'generated', label: 'Generated Prompt' },
              { id: 'optimized', label: 'Quality Breakdown' },
              { id: 'comparison', label: 'Comparison' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`rounded-md px-3 py-1 text-xs font-medium transition ${
                  activeTab === tab.id ? 'bg-primary/20 text-highlight' : 'text-textMuted hover:text-textPrimary'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Action Toolbar */}
        {activePrompt && (
          <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-border/60 text-xs">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-primary" />
              <span className="font-semibold text-textPrimary">
                Prompt Quality: <span className="text-highlight">{activePrompt.score}/100</span>
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-textSecondary hover:text-textPrimary transition"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <button
                onClick={() => {
                  toggleSavePrompt(activePrompt.id);
                  addToast(activePrompt.isSaved ? 'Removed from library' : 'Saved to Prompt Library!');
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-textSecondary hover:text-textPrimary transition"
              >
                <Bookmark className={`h-3.5 w-3.5 ${activePrompt.isSaved ? 'fill-primary text-primary' : ''}`} />
                {activePrompt.isSaved ? 'Saved' : 'Save'}
              </button>
              <button
                onClick={handleGenerate}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-textSecondary hover:text-textPrimary transition"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Regenerate
              </button>
              <button
                onClick={handleExport}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-textSecondary hover:text-textPrimary transition"
              >
                <Download className="h-3.5 w-3.5" />
                Export
              </button>
            </div>
          </div>
        )}

        {/* Workspace Content */}
        <div className="relative flex-1 pt-5">
          <AnimatePresence mode="wait">
            {isGenerating ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex h-full min-h-[360px] flex-col items-center justify-center gap-4 text-center"
              >
                <div className="h-12 w-12 rounded-2xl border border-primary/40 bg-primary/15 flex items-center justify-center shadow-glow animate-pulse">
                  <Sparkles className="h-6 w-6 text-highlight" />
                </div>
                <p className="text-sm font-medium text-textPrimary">{STAGES[stageIndex]}</p>
                <div className="w-64 space-y-2 pt-2">
                  <div className="h-2.5 w-full rounded-full bg-surface animate-pulse" />
                  <div className="h-2.5 w-4/5 mx-auto rounded-full bg-surface animate-pulse" />
                </div>
              </motion.div>
            ) : activePrompt && activeTab === 'generated' ? (
              <motion.div
                key="generated"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-5"
              >
                <div className="lg:col-span-8 rounded-xl border border-border bg-background/90 p-5 overflow-x-auto">
                  <SyntaxPromptViewer content={activePrompt.generatedPrompt} />
                </div>
                <div className="lg:col-span-4 rounded-xl border border-border bg-surface/60 p-4 space-y-4 h-fit">
                  <div className="text-xs font-semibold uppercase tracking-wider text-textMuted">
                    Structure Indicators
                  </div>
                  {activePrompt.metrics.slice(0, 4).map((m) => (
                    <div key={m.label} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-textSecondary">{m.label}</span>
                        <span className="font-semibold text-textPrimary">{m.score}</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-background overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${m.score}%` }}
                          transition={{ duration: 0.7 }}
                          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : activePrompt && activeTab === 'optimized' ? (
              <motion.div
                key="metrics"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {activePrompt.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl border border-border bg-surface/60 p-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-semibold text-textPrimary">{m.label}</span>
                      <span className="text-xs font-bold text-highlight">{m.score}/100</span>
                    </div>
                    <p className="text-xs text-textSecondary">{m.feedback}</p>
                  </div>
                ))}
              </motion.div>
            ) : activePrompt && activeTab === 'comparison' ? (
              <motion.div
                key="comparison"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <div className="rounded-xl border border-border bg-background/80 p-4">
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-amber-400">
                    <History className="h-3.5 w-3.5" /> Original Idea
                  </div>
                  <p className="font-mono text-xs text-textSecondary leading-relaxed">{activePrompt.idea}</p>
                </div>
                <div className="rounded-xl border border-primary/40 bg-background/90 p-4">
                  <div className="mb-2 text-xs font-semibold text-emerald-400">
                    Forged Version ({activePrompt.score}/100)
                  </div>
                  <SyntaxPromptViewer content={activePrompt.generatedPrompt} className="text-xs" />
                </div>
              </motion.div>
            ) : (
              <div className="flex h-64 items-center justify-center text-sm text-textMuted">
                Configure your idea on the left and click Generate Prompt.
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
