import { create } from 'zustand';
import { AIModelId, PromptRecord } from '@/types';
import { INITIAL_PROMPTS } from '@/services/mockData';

interface ToastMessage {
  id: string;
  title: string;
  type: 'success' | 'info' | 'error';
}

interface PromptState {
  prompts: PromptRecord[];
  activePrompt: PromptRecord | null;
  selectedModel: AIModelId;
  searchQuery: string;
  sidebarCollapsed: boolean;
  mobileMenuOpen: boolean;
  theme: 'dark' | 'light';
  toasts: ToastMessage[];
  setActivePrompt: (prompt: PromptRecord | null) => void;
  addPrompt: (prompt: PromptRecord) => void;
  toggleSavePrompt: (id: string) => void;
  deletePrompt: (id: string) => void;
  setSelectedModel: (model: AIModelId) => void;
  setSearchQuery: (q: string) => void;
  toggleSidebar: () => void;
  setMobileMenuOpen: (open: boolean) => void;
  toggleTheme: () => void;
  addToast: (title: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
}

export const usePromptStore = create<PromptState>((set) => ({
  prompts: INITIAL_PROMPTS,
  activePrompt: INITIAL_PROMPTS[0],
  selectedModel: 'claude-3-5-sonnet',
  searchQuery: '',
  sidebarCollapsed: false,
  mobileMenuOpen: false,
  theme: 'dark',
  toasts: [],
  setActivePrompt: (prompt) => set({ activePrompt: prompt }),
  addPrompt: (prompt) =>
    set((state) => ({
      prompts: [prompt, ...state.prompts],
      activePrompt: prompt,
    })),
  toggleSavePrompt: (id) =>
    set((state) => ({
      prompts: state.prompts.map((p) => (p.id === id ? { ...p, isSaved: !p.isSaved } : p)),
      activePrompt:
        state.activePrompt?.id === id
          ? { ...state.activePrompt, isSaved: !state.activePrompt.isSaved }
          : state.activePrompt,
    })),
  deletePrompt: (id) =>
    set((state) => ({
      prompts: state.prompts.filter((p) => p.id !== id),
      activePrompt: state.activePrompt?.id === id ? null : state.activePrompt,
    })),
  setSelectedModel: (selectedModel) => set({ selectedModel }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),
  toggleTheme: () =>
    set((state) => {
      const next = state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', next === 'dark');
      return { theme: next };
    }),
  addToast: (title, type = 'success') => {
    const id = String(Date.now() + Math.random());
    set((state) => ({ toasts: [...state.toasts, { id, title, type }] }));
    setTimeout(() => {
      set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
    }, 3000);
  },
  dismissToast: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));
