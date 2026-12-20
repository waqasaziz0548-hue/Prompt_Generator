import { usePromptStore } from '@/store/usePromptStore';

export function HistoryPage() {
  const { prompts } = usePromptStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Version History</h1>
        <p className="text-sm text-textSecondary mt-1">Chronological log of all forged prompts and quality scores.</p>
      </div>

      <div className="rounded-2xl border border-border bg-secondary overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-border bg-surface/60 text-textMuted uppercase tracking-wider">
            <tr>
              <th className="px-5 py-3">Prompt Title</th>
              <th className="px-5 py-3 hidden sm:table-cell">Category</th>
              <th className="px-5 py-3 hidden md:table-cell">Model</th>
              <th className="px-5 py-3">Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {prompts.map((p) => (
              <tr key={p.id} className="hover:bg-surface/40 transition">
                <td className="px-5 py-3.5 font-medium text-textPrimary">{p.title}</td>
                <td className="px-5 py-3.5 text-textSecondary hidden sm:table-cell">{p.category}</td>
                <td className="px-5 py-3.5 text-textSecondary hidden md:table-cell">{p.model}</td>
                <td className="px-5 py-3.5">
                  <span className="rounded-md bg-primary/15 border border-primary/30 px-2 py-0.5 font-semibold text-highlight">
                    {p.score}/100
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
