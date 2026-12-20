import { Link } from 'react-router-dom';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { ArrowUpRight, Bookmark, Gauge, Sparkles, Wand2, Zap } from 'lucide-react';
import { usePromptStore } from '@/store/usePromptStore';
import { TEMPLATES } from '@/services/mockData';

const USAGE_DATA = [
  { day: 'Mon', prompts: 18, score: 86 },
  { day: 'Tue', prompts: 29, score: 89 },
  { day: 'Wed', prompts: 24, score: 91 },
  { day: 'Thu', prompts: 41, score: 93 },
  { day: 'Fri', prompts: 36, score: 94 },
  { day: 'Sat', prompts: 28, score: 95 },
  { day: 'Sun', prompts: 45, score: 96 },
];

export function DashboardPage() {
  const { prompts } = usePromptStore();
  const savedCount = prompts.filter((p) => p.isSaved).length;
  const avgScore = prompts.length
    ? Math.round(prompts.reduce((sum, p) => sum + p.score, 0) / prompts.length)
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Welcome back, Waqas Aziz</h1>
          <p className="text-sm text-textSecondary mt-1">
            Monitor your prompt quality, recent activity, and quick workflows.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/app/optimizer"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-4 py-2 text-xs font-medium hover:bg-surface transition"
          >
            <Wand2 className="h-3.5 w-3.5 text-accent" /> Optimize Existing
          </Link>
          <Link
            to="/app/generator"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white shadow-glow hover:bg-primary-hover transition"
          >
            <Sparkles className="h-3.5 w-3.5" /> New Prompt
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Prompts Generated', value: '1,420', delta: '+18.4%', icon: Zap, color: 'text-highlight' },
          { label: 'Saved in Library', value: String(savedCount + 124), delta: '+6 this week', icon: Bookmark, color: 'text-accent' },
          { label: 'Average Quality Score', value: `${avgScore}/100`, delta: '+4.2 pts', icon: Gauge, color: 'text-emerald-400' },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="rounded-2xl border border-border bg-secondary p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-textSecondary">{kpi.label}</span>
                <Icon className={`h-4 w-4 ${kpi.color}`} />
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-2xl font-bold tracking-tight">{kpi.value}</span>
                <span className="text-[11px] font-medium text-emerald-400">{kpi.delta}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-secondary p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-semibold">Weekly Prompt Activity</h2>
            <span className="text-xs text-textMuted">Last 7 days</span>
          </div>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={USAGE_DATA}>
                <defs>
                  <linearGradient id="promptGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C5CFC" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#7C5CFC" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#151C2E',
                    border: '1px solid #273149',
                    borderRadius: '10px',
                    fontSize: '12px',
                  }}
                />
                <Area type="monotone" dataKey="prompts" stroke="#7C5CFC" strokeWidth={2} fill="url(#promptGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-secondary p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold">Recent Prompts</h2>
            <Link to="/app/history" className="text-xs text-highlight hover:underline">
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {prompts.slice(0, 4).map((item) => (
              <Link
                key={item.id}
                to="/app/generator"
                className="flex items-center justify-between rounded-xl border border-border/60 bg-surface/50 p-3 hover:border-primary/40 transition"
              >
                <div className="min-w-0 pr-3">
                  <p className="truncate text-xs font-medium text-textPrimary">{item.title}</p>
                  <p className="text-[11px] text-textMuted mt-0.5">{item.category}</p>
                </div>
                <span className="shrink-0 rounded-md bg-primary/15 border border-primary/30 px-2 py-0.5 text-[11px] font-semibold text-highlight">
                  {item.score}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Popular Templates */}
      <div className="rounded-2xl border border-border bg-secondary p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold">Frequently Used Templates</h2>
          <Link to="/app/templates" className="inline-flex items-center gap-1 text-xs text-highlight hover:underline">
            Browse Library <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TEMPLATES.slice(0, 3).map((tpl) => (
            <div key={tpl.id} className="rounded-xl border border-border bg-surface/40 p-4">
              <div className="flex items-center justify-between text-[11px] text-textMuted mb-2">
                <span>{tpl.category}</span>
                <span className="text-emerald-400 font-medium">{tpl.score}/100</span>
              </div>
              <h3 className="text-sm font-semibold text-textPrimary">{tpl.title}</h3>
              <p className="mt-1 text-xs text-textSecondary line-clamp-2">{tpl.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
