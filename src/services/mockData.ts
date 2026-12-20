import { AIModel, PromptRecord, TemplateItem } from '@/types';

export const AI_MODELS: AIModel[] = [
  {
    id: 'claude-3-5-sonnet',
    name: 'Claude 3.5 Sonnet',
    provider: 'Anthropic',
    badge: 'Optimized',
    description: 'Superior reasoning, structured XML instructions, and production-grade coding.',
    bestFor: ['Full-Stack Code', 'System Architecture', 'Technical Writing'],
    color: '#D97757',
  },
  {
    id: 'gpt-4o',
    name: 'GPT-4o',
    provider: 'OpenAI',
    badge: 'Popular',
    description: 'Fast, versatile multimodal instruction following and structured JSON output.',
    bestFor: ['General Tasks', 'Business Strategy', 'Data Extraction'],
    color: '#10A37F',
  },
  {
    id: 'gemini-1-5-pro',
    name: 'Gemini 1.5 Pro',
    provider: 'Google',
    badge: 'Long Context',
    description: 'Massive context window ideal for analyzing entire codebases and documents.',
    bestFor: ['Research', 'Codebase Audit', 'Document Synthesis'],
    color: '#4F9CF9',
  },
  {
    id: 'cursor',
    name: 'Cursor Rules',
    provider: 'Cursor AI',
    badge: 'IDE Native',
    description: 'Tailored .cursorrules instructions for agentic IDE code generation.',
    bestFor: ['Refactoring', 'Component Scaffolding', 'Bug Fixing'],
    color: '#A78BFA',
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    provider: 'GitHub',
    badge: 'Dev Flow',
    description: 'Concise inline prompt specifications for accurate autocompletion and PR reviews.',
    bestFor: ['Unit Tests', 'Inline Functions', 'Docstrings'],
    color: '#94A3B8',
  },
];

export const CATEGORIES = [
  'Software Engineering',
  'Web Development',
  'AI and Machine Learning',
  'Business',
  'Marketing',
  'Education',
  'Research',
  'Image Generation',
  'Video Generation',
  'Creative Writing',
  'Productivity',
  'Custom',
];

export const INITIAL_PROMPTS: PromptRecord[] = [
  {
    id: 'pr-101',
    title: 'Developer Portfolio Architecture',
    idea: 'Build a modern production-ready developer portfolio website with Framer Motion, dark mode toggle, interactive projects grid, and contact form.',
    generatedPrompt: `# ROLE & OBJECTIVE:
You are an expert Senior Frontend Engineer specializing in React, Next.js, and Framer Motion. Build a modern production-ready developer portfolio website with Framer Motion animations, a smooth dark/light mode toggle, an interactive filterable projects grid, and a validated contact form.

# CONTEXT:
The user requires a high-performance, responsive portfolio website that showcases technical depth, clean motion choreography, and accessibility compliance (WCAG AA).

# TECHNICAL REQUIREMENTS:
- Next.js 14 App Router, Tailwind CSS, Framer Motion, TypeScript
- Target Lighthouse score 95+ across Performance, Accessibility, and SEO
- Reusable UI components with clean folder architecture
- Smooth dark/light theme toggle respecting system preferences

# OUTPUT STRUCTURE:
1. Component Architecture Breakdown
2. Step-by-step Implementation Details
3. Motion Design & Animation Specifications
4. Complete Production Code Snippets`,
    category: 'Web Development',
    model: 'claude-3-5-sonnet',
    purpose: 'Code Generation',
    complexity: 'Advanced / Structured',
    tone: 'Technical & Professional',
    outputFormat: 'Code & Structured Markdown',
    context: 'Modern SaaS-inspired dark aesthetic targeting engineering recruiters.',
    constraints: 'No heavy external animation bloat. Prefer transform and opacity.',
    score: 96,
    metrics: [
      { label: 'Clarity', score: 98, feedback: 'Goal and deliverable are unambiguous.' },
      { label: 'Context', score: 94, feedback: 'Strong technical stack and target audience framing.' },
      { label: 'Specificity', score: 97, feedback: 'Explicit Lighthouse and accessibility constraints.' },
      { label: 'Structure', score: 96, feedback: 'Clear Markdown hierarchy with numbered outputs.' },
      { label: 'Constraints', score: 93, feedback: 'Good performance guardrails included.' },
      { label: 'Output Format', score: 98, feedback: 'Specifies exact sections expected in response.' },
      { label: 'Role Definition', score: 97, feedback: 'Well-calibrated Senior Frontend Engineer persona.' },
      { label: 'Completeness', score: 95, feedback: 'Covers architecture, UI, motion, and code.' },
    ],
    createdAt: '2026-12-20T18:30:00Z',
    isSaved: true,
    versions: [
      {
        id: 'v1',
        version: 'v1.0',
        content: 'Build a modern portfolio website with React, Framer Motion, dark mode, projects grid, and contact form.',
        score: 62,
        timestamp: '2026-12-20T18:10:00Z',
        note: 'Initial raw idea',
      },
      {
        id: 'v2',
        version: 'v1.2',
        content: `# ROLE & OBJECTIVE:
You are an expert Senior Frontend Engineer...`,
        score: 96,
        timestamp: '2026-12-20T18:30:00Z',
        note: 'Structured with constraints & output format',
      },
    ],
  },
  {
    id: 'pr-102',
    title: 'SaaS Pricing Page Copywriting',
    idea: 'Write high-converting pricing page copy for a B2B AI developer tool with 3 tiers.',
    generatedPrompt: `# ROLE & OBJECTIVE:
You are a B2B SaaS Conversion Copywriter specializing in developer tools. Write complete, high-converting pricing page copy for a 3-tier AI platform.

# TIERS:
- Starter (Free): Individual developers exploring workflows
- Pro ($29/mo): Power users and growing engineering teams
- Enterprise (Custom): Security-first organizations needing SSO & SLAs

# OUTPUT STRUCTURE:
1. Hero Headline & Value Subtitle
2. Tier Comparison Matrix with micro-copy
3. Objection-Handling FAQ (5 items)`,
    category: 'Marketing',
    model: 'gpt-4o',
    purpose: 'Copywriting',
    complexity: 'Intermediate',
    tone: 'Persuasive & Crisp',
    outputFormat: 'Structured Markdown',
    score: 91,
    metrics: [
      { label: 'Clarity', score: 93, feedback: 'Clear audience and deliverables.' },
      { label: 'Context', score: 89, feedback: 'Add competitor positioning for even sharper copy.' },
      { label: 'Specificity', score: 92, feedback: 'Defined tier breakdown and pricing.' },
      { label: 'Structure', score: 94, feedback: 'Organized into logical page sections.' },
      { label: 'Constraints', score: 87, feedback: 'Consider adding max word count per card.' },
      { label: 'Output Format', score: 92, feedback: 'Includes FAQ and comparison matrix.' },
      { label: 'Role Definition', score: 91, feedback: 'Specific B2B devtool copywriter role.' },
      { label: 'Completeness', score: 90, feedback: 'Ready for direct design handoff.' },
    ],
    createdAt: '2026-12-19T14:20:00Z',
    isSaved: true,
    versions: [],
  },
];

export const TEMPLATES: TemplateItem[] = [
  {
    id: 'tpl-1',
    title: 'Senior React Architect Review',
    description: 'Comprehensive PR review prompt focusing on performance, accessibility, and modular patterns.',
    category: 'Software Engineering',
    model: 'claude-3-5-sonnet',
    uses: '14.2k',
    score: 97,
    prompt: `# ROLE:
You are a Staff Frontend Architect...
# TASK:
Review the provided React code for re-render bottlenecks, TypeScript safety, and clean architecture.`,
  },
  {
    id: 'tpl-2',
    title: 'Cursor .cursorrules Generator',
    description: 'Create strict, project-specific system rules for Cursor AI to follow your exact stack.',
    category: 'Web Development',
    model: 'cursor',
    uses: '22.8k',
    score: 96,
    prompt: `# PROJECT RULES:
- Use TypeScript strict mode
- Prefer Tailwind CSS utility classes
- Keep components under 200 lines`,
  },
  {
    id: 'tpl-3',
    title: 'Executive Research Synthesizer',
    description: 'Distill long technical papers or market reports into concise board-ready memos.',
    category: 'Research',
    model: 'gemini-1-5-pro',
    uses: '9.4k',
    score: 94,
    prompt: `# OBJECTIVE:
Synthesize the attached documents into: (1) Executive Summary, (2) Key Quantitative Findings, (3) Strategic Risks.`,
  },
  {
    id: 'tpl-4',
    title: 'SaaS Launch Campaign Blueprint',
    description: 'End-to-end Product Hunt, X/Twitter, and email launch sequence generator.',
    category: 'Marketing',
    model: 'gpt-4o',
    uses: '18.1k',
    score: 93,
    prompt: `# ROLE:
Growth Marketing Lead for AI SaaS.
# DELIVERABLE:
7-day launch calendar with hooks, CTAs, and social proof prompts.`,
  },
  {
    id: 'tpl-5',
    title: 'System Design Interview Coach',
    description: 'Interactive interviewer that challenges your distributed systems design step-by-step.',
    category: 'Education',
    model: 'claude-3-5-sonnet',
    uses: '11.6k',
    score: 95,
    prompt: `# MODE:
Interactive Socratic Interviewer.
# TOPIC:
Design a high-throughput URL shortener or notification service.`,
  },
  {
    id: 'tpl-6',
    title: 'Flask REST API Scaffolding',
    description: 'Generate clean blueprints, Marshmallow schemas, JWT auth, and pytest suites.',
    category: 'Software Engineering',
    model: 'github-copilot',
    uses: '7.9k',
    score: 92,
    prompt: `# STACK:
Python 3.12, Flask, SQLAlchemy, Pydantic.
# TASK:
Scaffold a modular REST API blueprint with error handlers.`,
  },
];
