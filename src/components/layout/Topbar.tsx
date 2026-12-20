import { useLocation } from 'react-router-dom';
import { Bell, Menu, Moon, Search, Sun, ChevronDown } from 'lucide-react';
import { usePromptStore } from '@/store/usePromptStore';
import { AI_MODELS } from '@/services/mockData';

const ROUTE_TITLES: Record<string, string> = {
  '/app': 'Workspace / Dashboard',
  '/app/generator': 'Workspace / Prompt Generator',
  '/app/optimizer': 'Workspace / Prompt Optimizer',
  '/app/analyzer': 'Workspace / Prompt Analyzer',
  '/app/library': 'Workspace / Prompt Library',
  '/app/templates': 'Workspace / Templates',
  '/app/history': 'Workspace / Version History',
  '/app/models': 'Workspace / AI Models',
  '/app/settings': 'Workspace / Settings',
};

export function Topbar() {
  const { pathname } = useLocation();
  const {
    selectedModel,
    setSelectedModel,
    searchQuery,
    setSearchQuery,
    setMobileMenuOpen,
    theme,
    toggleTheme,
    addToast,
  } = usePromptStore();

  const breadcrumb = ROUTE_TITLES[pathname] || 'Workspace';

  return (
    <header className="h-16 shrink-0 border-b border-border bg-secondary/80 backdrop-blur-md px-4 lg:px-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="lg:hidden rounded-lg border border-border p-2 text-textSecondary hover:bg-surface hover:text-textPrimary"
        >
          <Menu className="h-4 w-4" />
        </button>
        <div className="truncate text-sm font-medium text-textSecondary">
          {breadcrumb.split(' / ').map((part, i, arr) => (
            <span key={part}>
              <span className={i === arr.length - 1 ? 'text-textPrimary' : 'text-textMuted'}>{part}</span>
              {i < arr.length - 1 && <span className="mx-2 text-textMuted">/</span>}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Global Model Switcher */}
        <div className="hidden md:flex items-center relative">
          <select
            value={selectedModel}
            onChange={(e) => {
              setSelectedModel(e.target.value as any);
              addToast(`Switched default model to ${e.target.value}`, 'info');
            }}
            className="appearance-none rounded-lg border border-border bg-surface pl-3 pr-8 py-1.5 text-xs font-medium text-textPrimary focus:border-primary focus:outline-none cursor-pointer"
          >
            {AI_MODELS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-textMuted" />
        </div>

        {/* Search */}
        <div className="hidden sm:flex items-center relative">
          <Search className="absolute left-3 h-3.5 w-3.5 text-textMuted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search prompts..."
            className="w-40 lg:w-56 rounded-lg border border-border bg-surface pl-8 pr-12 py-1.5 text-xs text-textPrimary placeholder:text-textMuted focus:border-primary focus:outline-none transition-all"
          />
          <kbd className="hidden lg:inline-block absolute right-2 rounded border border-border bg-background px-1.5 py-0.5 text-[10px] text-textMuted">
            Ctrl+K
          </kbd>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="rounded-lg border border-border bg-surface p-2 text-textSecondary hover:text-textPrimary transition"
          title="Toggle theme"
        >
          {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
        </button>

        {/* Notifications */}
        <button
          onClick={() => addToast('You are all caught up!', 'info')}
          className="relative rounded-lg border border-border bg-surface p-2 text-textSecondary hover:text-textPrimary transition"
        >
          <Bell className="h-3.5 w-3.5" />
          <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
        </button>

        {/* Profile */}
        <div className="flex items-center gap-2 rounded-lg border border-border bg-surface px-2.5 py-1.5">
          <div className="h-6 w-6 rounded-full bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-[11px] font-bold text-white">
            WA
          </div>
          <span className="hidden sm:inline text-xs font-medium text-textPrimary">Waqas Aziz</span>
        </div>
      </div>
    </header>
  );
}
