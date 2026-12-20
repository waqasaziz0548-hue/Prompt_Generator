import { NavLink, Link } from 'react-router-dom';
import {
  LayoutGrid,
  Sparkles,
  Wand2,
  Gauge,
  Library,
  FileCode2,
  History,
  Cpu,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from 'lucide-react';
import { usePromptStore } from '@/store/usePromptStore';
import { cn } from '@/utils/cn';

const NAV_ITEMS = [
  { to: '/app', label: 'Dashboard', icon: LayoutGrid, end: true },
  { to: '/app/generator', label: 'Prompt Generator', icon: Sparkles, badge: 'Violet' },
  { to: '/app/optimizer', label: 'Prompt Optimizer', icon: Wand2 },
  { to: '/app/analyzer', label: 'Prompt Analyzer', icon: Gauge },
  { to: '/app/library', label: 'Prompt Library', icon: Library },
  { to: '/app/templates', label: 'Templates', icon: FileCode2 },
  { to: '/app/history', label: 'Version History', icon: History },
  { to: '/app/models', label: 'AI Models', icon: Cpu },
  { to: '/app/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  const { sidebarCollapsed, toggleSidebar, mobileMenuOpen, setMobileMenuOpen } = usePromptStore();

  const content = (
    <div className="flex h-full flex-col bg-secondary border-r border-border">
      {/* Brand */}
      <div className="flex h-16 items-center justify-between px-4 border-b border-border/60">
        <Link to="/" className="flex items-center gap-2.5 overflow-hidden">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/20 border border-primary/40 shadow-glow">
            <Sparkles className="h-4 w-4 text-highlight" />
          </div>
          {!sidebarCollapsed && (
            <span className="text-[15px] font-semibold tracking-tight text-textPrimary whitespace-nowrap">
              PromptForge <span className="text-highlight">AI</span>
            </span>
          )}
        </Link>
        <button
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden rounded-md p-1.5 text-textSecondary hover:bg-surface hover:text-textPrimary"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                cn(
                  'group relative flex items-center gap-3 rounded-lg px-3 py-2 text-[13.5px] font-medium transition-all',
                  isActive
                    ? 'bg-primary/15 text-textPrimary border border-primary/30 shadow-[inset_2px_0_0_#7C5CFC]'
                    : 'text-textSecondary hover:bg-surface hover:text-textPrimary border border-transparent'
                )
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
              {!sidebarCollapsed && item.badge && (
                <span className="ml-auto rounded-full bg-primary/20 border border-primary/30 px-2 py-0.5 text-[10px] font-medium text-highlight">
                  Pro
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Usage Widget */}
      {!sidebarCollapsed && (
        <div className="p-4 border-t border-border/60">
          <div className="rounded-xl bg-surface/80 border border-border p-3.5">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-textSecondary">Usage</span>
              <span className="font-medium text-textPrimary">1,420 / 5,000</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-background overflow-hidden">
              <div className="h-full w-[28%] rounded-full bg-gradient-to-r from-primary to-accent" />
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-[11px] text-textMuted">Pro Plan</span>
              <Link
                to="/app/settings"
                className="rounded-md border border-primary/40 bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-highlight hover:bg-primary/20 transition"
              >
                Upgrade
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Collapse Button (Desktop) */}
      <div className="hidden lg:flex items-center justify-end p-2 border-t border-border/60">
        <button
          onClick={toggleSidebar}
          className="rounded-md p-1.5 text-textMuted hover:bg-surface hover:text-textPrimary transition"
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {sidebarCollapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={cn(
          'hidden lg:block shrink-0 transition-all duration-300 ease-in-out',
          sidebarCollapsed ? 'w-[72px]' : 'w-[248px]'
        )}
      >
        {content}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative w-[260px] max-w-[80vw] h-full z-10">{content}</div>
        </div>
      )}
    </>
  );
}
