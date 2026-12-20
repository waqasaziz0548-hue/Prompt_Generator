import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Wand2,
  Gauge,
  Cpu,
  Layers,
  History,
  Check,
  Terminal,
  Zap,
} from 'lucide-react';
import { AI_MODELS } from '@/services/mockData';

const OPTIMIZED_DEMO = `# ROLE & OBJECTIVE:
You are an expert Senior Frontend Engineer specializing in React, Next.js, and Framer Motion. Build a modern, production-ready developer portfolio website.

# TECHNICAL REQUIREMENTS:
- Next.js 14 App Router, Tailwind CSS, TypeScript
- Smooth dark/light theme toggle & 95+ Lighthouse score
- Filterable interactive projects grid with modal case studies

# OUTPUT STRUCTURE:
1. Component Architecture Breakdown
2. Step-by-Step Implementation Code
3. Motion Choreography Specs`;

export function LandingPage() {
  const [typedText, setTypedText] = useState('');
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTypedText(OPTIMIZED_DEMO.slice(0, i));
      i += 6;
      if (i > OPTIMIZED_DEMO.length) {
        clearInterval(interval);
        setTypedText(OPTIMIZED_DEMO);
      }
    }, 25);
    return () => clearInterval(interval);
  }, []);

  const steps = ['Idea', 'Context', 'Optimization', 'Structured Prompt', 'AI Ready'];

  return (
    <div className="min-h-screen bg-background text-textPrimary relative overflow-hidden">
      {/* Ambient background orbs */}
      <div className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-40" />
      <div className="pointer-events-none fixed -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-primary/15 blur-[120px] animate-pulse-slow" />
      <div className="pointer-events-none fixed top-40 right-1/4 h-[420px] w-[420px] rounded-full bg-accent/10 blur-[120px]" />

      {/* Navbar */}
      <header className="relative z-10 border-b border-border/60 bg-background/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 border border-primary/40 shadow-glow">
              <Sparkles className="h-4 w-4 text-highlight" />
            </div>
            <span className="text-base font-semibold tracking-tight">
              PromptForge <span className="text-highlight">AI</span>
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-textSecondary">
            <a href="#transformation" className="hover:text-textPrimary transition">Demo</a>
            <a href="#features" className="hover:text-textPrimary transition">Features</a>
            <a href="#models" className="hover:text-textPrimary transition">AI Models</a>
            <a href="#workflow" className="hover:text-textPrimary transition">Workflow</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/app" className="text-sm font-medium text-textSecondary hover:text-textPrimary transition">
              Dashboard
            </Link>
            <Link
              to="/app/generator"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white shadow-glow hover:bg-primary-hover transition"
            >
              Launch App
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pt-20 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-medium text-highlight mb-6"
        >
          <Zap className="h-3.5 w-3.5" />
          Engineered for Claude 3.5, GPT-4o, Gemini & Cursor
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mx-auto max-w-4xl text-4xl sm:text-6xl font-bold tracking-tight leading-[1.08]"
        >
          Your Ideas Deserve{' '}
          <span className="bg-gradient-to-r from-highlight via-primary to-accent bg-clip-text text-transparent">
            Better Prompts.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-textSecondary leading-relaxed"
        >
          PromptForge AI transforms rough ideas into structured, model-specific instructions with automated quality scoring, version comparison, and team-ready prompt libraries.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            to="/app/generator"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-glow hover:bg-primary-hover transition"
          >
            Start Forging Prompts <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/app"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/80 px-6 py-3.5 text-sm font-semibold text-textPrimary hover:bg-surface transition"
          >
            Explore the Platform
          </Link>
        </motion.div>

        {/* Live Transformation Demo */}
        <motion.div
          id="transformation"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6 text-left"
        >
          <div className="glass-panel rounded-2xl p-6 shadow-card flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-textMuted">Raw Input Idea</span>
                <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-400">
                  Score: 48/100
                </span>
              </div>
              <div className="rounded-xl border border-border bg-background/80 p-5 font-mono text-sm text-textSecondary">
                "Build a modern portfolio website."
              </div>
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs text-textMuted">
              <Terminal className="h-4 w-4 text-primary" />
              Missing role framing, stack constraints, and output format.
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6 shadow-card border-primary/40 relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-highlight">PromptForge Output</span>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400">
                Score: 96/100
              </span>
            </div>
            <pre className="rounded-xl border border-border bg-background/90 p-5 font-mono text-[12.5px] leading-relaxed text-[#CBD5E1] whitespace-pre-wrap min-h-[210px]">
              {typedText}
              <span className="inline-block h-4 w-1.5 bg-primary animate-pulse align-middle ml-0.5" />
            </pre>
          </div>
        </motion.div>
      </section>

      {/* Feature Showcase */}
      <section id="features" className="relative z-10 mx-auto max-w-7xl px-6 py-20 border-t border-border/50">
        <div className="mb-12">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">Everything you need to engineer great prompts</h2>
          <p className="mt-3 text-textSecondary max-w-2xl">
            Designed like a precision IDE for prompt engineering—not another generic chat wrapper.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Sparkles, title: 'AI Prompt Generator', desc: 'Split-panel workspace with category, tone, complexity, and model-specific tuning.' },
            { icon: Wand2, title: 'Prompt Optimizer', desc: 'Side-by-side before & after diffs highlighting missing context and weak verbs.' },
            { icon: Gauge, title: 'Quality Analyzer', desc: '8-dimension scoring across clarity, context, constraints, structure, and specificity.' },
            { icon: Cpu, title: 'AI Model Adaptation', desc: 'Tailor instructions specifically for Claude 3.5, GPT-4o, Gemini, and Cursor.' },
            { icon: Layers, title: 'Template Library', desc: 'Battle-tested blueprints for engineering, research, marketing, and system design.' },
            { icon: History, title: 'Version Comparison', desc: 'Track every prompt iteration with score deltas and one-click rollbacks.' },
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="group rounded-2xl border border-border bg-secondary/70 p-6 hover:border-primary/50 hover:bg-surface/70 transition-all"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 border border-primary/30 text-highlight group-hover:scale-105 transition">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-textPrimary">{feat.title}</h3>
                <p className="mt-2 text-sm text-textSecondary leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* AI Models Showcase */}
      <section id="models" className="relative z-10 mx-auto max-w-7xl px-6 py-16 border-t border-border/50">
        <h2 className="text-center text-sm font-semibold uppercase tracking-widest text-textMuted mb-8">
          Optimized for leading AI platforms
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {AI_MODELS.map((m) => (
            <div
              key={m.id}
              className="flex items-center gap-3 rounded-xl border border-border bg-secondary px-5 py-3 hover:border-primary/40 transition"
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: m.color }} />
              <span className="text-sm font-medium text-textPrimary">{m.name}</span>
              <span className="text-[11px] text-textMuted">{m.provider}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Workflow */}
      <section id="workflow" className="relative z-10 mx-auto max-w-7xl px-6 py-20 border-t border-border/50">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12">How PromptForge Works</h2>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {steps.map((step, i) => (
            <div key={step} className="flex items-center gap-3">
              <button
                onClick={() => setActiveStep(i)}
                className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                  activeStep === i
                    ? 'border-primary bg-primary/20 text-white shadow-glow'
                    : 'border-border bg-secondary text-textSecondary hover:text-textPrimary'
                }`}
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-background text-[11px] font-bold">
                  {activeStep > i ? <Check className="h-3 w-3 text-emerald-400" /> : i + 1}
                </span>
                {step}
              </button>
              {i < steps.length - 1 && <ArrowRight className="h-4 w-4 text-textMuted hidden sm:block" />}
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 mx-auto max-w-5xl px-6 py-24">
        <div className="rounded-3xl border border-primary/30 bg-gradient-to-b from-primary/15 to-secondary p-10 sm:p-16 text-center shadow-glow">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">Stop Guessing. Start Prompting Smarter.</h2>
          <p className="mt-4 text-textSecondary max-w-xl mx-auto">
            Jump straight into the PromptForge workspace and forge your first production-ready prompt in seconds.
          </p>
          <Link
            to="/app/generator"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-white hover:bg-primary-hover transition shadow-glow"
          >
            Create Your First Prompt <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
