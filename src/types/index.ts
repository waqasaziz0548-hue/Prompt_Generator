export type AIModelId =
  | 'claude-3-5-sonnet'
  | 'gpt-4o'
  | 'gemini-1-5-pro'
  | 'cursor'
  | 'github-copilot'
  | 'midjourney-v6';

export interface AIModel {
  id: AIModelId;
  name: string;
  provider: string;
  badge: string;
  description: string;
  bestFor: string[];
  color: string;
}

export interface QualityMetric {
  label: string;
  score: number;
  feedback: string;
}

export interface PromptVersion {
  id: string;
  version: string;
  content: string;
  score: number;
  timestamp: string;
  note: string;
}

export interface PromptRecord {
  id: string;
  title: string;
  idea: string;
  generatedPrompt: string;
  category: string;
  model: AIModelId;
  purpose: string;
  complexity: string;
  tone: string;
  outputFormat: string;
  context?: string;
  constraints?: string;
  score: number;
  metrics: QualityMetric[];
  createdAt: string;
  versions: PromptVersion[];
  isSaved: boolean;
}

export interface TemplateItem {
  id: string;
  title: string;
  description: string;
  category: string;
  model: AIModelId;
  uses: string;
  score: number;
  prompt: string;
}

export interface GeneratePromptPayload {
  idea: string;
  category: string;
  model: AIModelId;
  purpose: string;
  complexity: string;
  tone: string;
  outputFormat: string;
  context?: string;
  constraints?: string;
}
