import axios from 'axios';
import { GeneratePromptPayload, PromptRecord, QualityMetric } from '@/types';
import { INITIAL_PROMPTS } from './mockData';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';
const USE_MOCK = import.meta.env.VITE_USE_MOCK_API !== 'false';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

function buildStructuredPrompt(payload: GeneratePromptPayload): string {
  const roleMap: Record<string, string> = {
    'Web Development': 'Senior Frontend Architect specializing in React, TypeScript, and modern UI engineering',
    'Software Engineering': 'Staff Software Engineer focused on clean architecture, scalability, and testing',
    'AI and Machine Learning': 'Principal ML Engineer experienced in LLM evaluation and prompt engineering',
    'Marketing': 'B2B SaaS Growth Copywriter and Conversion Strategist',
    'Business': 'Management Consultant and Product Strategy Lead',
    'Research': 'Principal Technical Researcher and Data Synthesizer',
  };

  const role = roleMap[payload.category] || `Expert ${payload.category} Specialist`;

  return `# ROLE & OBJECTIVE:
You are an expert ${role}. ${payload.idea.trim()}

# CONTEXT:
${payload.context?.trim() || `The user needs a high-quality, production-ready result tailored for ${payload.model} with a ${payload.tone.toLowerCase()} tone and ${payload.complexity.toLowerCase()} depth.`}

# TECHNICAL REQUIREMENTS & CONSTRAINTS:
- Target Model: ${payload.model}
- Purpose: ${payload.purpose}
- Tone & Voice: ${payload.tone}
- ${payload.constraints?.trim() || 'Avoid vague generalizations, placeholder text, or unnecessary filler.'}

# OUTPUT STRUCTURE (${payload.outputFormat}):
1. Executive Overview & Strategy
2. Step-by-step Implementation Details
3. Edge Cases, Best Practices & Guardrails
4. Verification Checklist`;
}

function generateMetrics(text: string): { score: number; metrics: QualityMetric[] } {
  const hasRole = /# ROLE|You are/i.test(text);
  const hasContext = /# CONTEXT/i.test(text);
  const hasConstraints = /CONSTRAINTS|REQUIREMENTS/i.test(text);
  const hasStructure = /# OUTPUT|1\./i.test(text);
  const base = Math.min(98, 72 + (hasRole ? 7 : 0) + (hasContext ? 6 : 0) + (hasConstraints ? 6 : 0) + (hasStructure ? 6 : 0));

  const metrics: QualityMetric[] = [
    { label: 'Clarity', score: Math.min(99, base + 2), feedback: 'Objective and primary deliverable are clearly stated.' },
    { label: 'Context', score: hasContext ? Math.min(98, base - 2) : 64, feedback: hasContext ? 'Background framing gives the model strong grounding.' : 'Add audience, stack, or domain context.' },
    { label: 'Specificity', score: Math.min(97, base + 1), feedback: 'Concrete instructions reduce hallucination risk.' },
    { label: 'Structure', score: hasStructure ? Math.min(98, base) : 60, feedback: hasStructure ? 'Clean section headers aid model attention.' : 'Organize instructions with Markdown headers.' },
    { label: 'Constraints', score: hasConstraints ? Math.min(96, base - 3) : 58, feedback: hasConstraints ? 'Guardrails prevent overly generic responses.' : 'Specify what the AI should avoid.' },
    { label: 'Output Format', score: Math.min(98, base + 1), feedback: 'Expected output format is explicitly defined.' },
    { label: 'Role Definition', score: hasRole ? 97 : 62, feedback: hasRole ? 'Strong domain persona anchors tone and depth.' : 'Open with a specific expert role.' },
    { label: 'Completeness', score: base, feedback: 'Prompt is balanced and ready for production use.' },
  ];
  return { score: base, metrics };
}

export const promptApi = {
  async generate(payload: GeneratePromptPayload): Promise<PromptRecord> {
    if (!USE_MOCK) {
      const { data } = await apiClient.post<PromptRecord>('/prompts/generate', payload);
      return data;
    }
    await new Promise((r) => setTimeout(r, 1400));
    const generatedPrompt = buildStructuredPrompt(payload);
    const { score, metrics } = generateMetrics(generatedPrompt);
    return {
      id: `pr-${Date.now()}`,
      title: payload.idea.slice(0, 42) + (payload.idea.length > 42 ? '...' : ''),
      idea: payload.idea,
      generatedPrompt,
      category: payload.category,
      model: payload.model,
      purpose: payload.purpose,
      complexity: payload.complexity,
      tone: payload.tone,
      outputFormat: payload.outputFormat,
      context: payload.context,
      constraints: payload.constraints,
      score,
      metrics,
      createdAt: new Date().toISOString(),
      isSaved: false,
      versions: [
        {
          id: `v1-${Date.now()}`,
          version: 'v1.0',
          content: payload.idea,
          score: 54,
          timestamp: new Date().toISOString(),
          note: 'Original input',
        },
        {
          id: `v2-${Date.now()}`,
          version: 'v1.1',
          content: generatedPrompt,
          score,
          timestamp: new Date().toISOString(),
          note: 'AI forged version',
        },
      ],
    };
  },

  async optimize(rawPrompt: string): Promise<{
    original: string;
    optimized: string;
    missingContext: string[];
    weakInstructions: string[];
    improvements: string[];
    scoreBefore: number;
    scoreAfter: number;
  }> {
    if (!USE_MOCK) {
      const { data } = await apiClient.post('/prompts/optimize', { prompt: rawPrompt });
      return data;
    }
    await new Promise((r) => setTimeout(r, 1100));
    const optimized = `# ROLE & OBJECTIVE:
You are an expert specialist in this domain. Execute the following request with precision, clarity, and production-ready quality:

"${rawPrompt.trim()}"

# CONTEXT & ASSUMPTIONS:
- Assume the reader is a technical professional seeking immediately actionable output.
- Prioritize clarity, modern best practices, and verifiable details.

# CONSTRAINTS:
- Avoid vague filler, fluff, or generic advice.
- Explicitly state any assumptions made if input parameters are ambiguous.

# OUTPUT FORMAT:
1. Direct Solution / Core Deliverable
2. Step-by-Step Breakdown
3. Edge Cases & Optimization Tips`;

    return {
      original: rawPrompt,
      optimized,
      missingContext: [
        'Target audience expertise level is not specified.',
        'Domain constraints or technology stack are missing.',
      ],
      weakInstructions: [
        'Prompt lacks an explicit expert persona or role.',
        'No structured output format requested (Markdown, JSON, steps).',
      ],
      improvements: [
        'Added calibrated Role & Objective framing.',
        'Introduced explicit Context & Constraints sections.',
        'Defined numbered Output Format to increase reliability.',
      ],
      scoreBefore: 56,
      scoreAfter: 94,
    };
  },

  async analyze(promptText: string): Promise<{ score: number; metrics: QualityMetric[] }> {
    if (!USE_MOCK) {
      const { data } = await apiClient.post('/prompts/analyze', { prompt: promptText });
      return data;
    }
    await new Promise((r) => setTimeout(r, 700));
    return generateMetrics(promptText);
  },

  async listHistory(): Promise<PromptRecord[]> {
    if (!USE_MOCK) {
      const { data } = await apiClient.get<PromptRecord[]>('/prompts');
      return data;
    }
    return INITIAL_PROMPTS;
  },
};
