import { useNavigate } from 'react-router-dom';
import { Trash2, ArrowUpRight, Bookmark } from 'lucide-react';
import { usePromptStore } from '@/store/usePromptStore';

export function LibraryPage() {
  const { prompts, searchQuery, setActivePrompt, deletePrompt, addToast } = usePromptStore();
  const navigate = useNavigate();

  const filtered = prompts.filter(
    (p) =>
      p.isSaved &&
      (p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Prompt Library</h1>
        <p className="text-sm text-textSecondary mt-1">Your curated collection of saved, high-scoring prompts.</p>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-border bg-secondary p-12 text-center">
          <Bookmark className="mx-auto h-8 w-8 text-textMuted mb-3" />
          <p className="text-sm text-textSecondary">No saved prompts match your filter yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <div key={item.id} className="rounded-2xl border border-border bg-secondary p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-[11px] mb-2">
                  <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-textSecondary">
                    {item.category}
                  </span>
                  <span className="font-semibold text-highlight">{item.score}/100</span>
                </div>
                <h3 className="text-sm font-semibold text-textPrimary">{item.title}</h3>
                <p className="mt-2 text-xs text-textSecondary line-clamp-3">{item.idea}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-3">
                <button
                  onClick={() => {
                    deletePrompt(item.id);
                    addToast('Prompt deleted', 'info');
                  }}
                  className="text-textMuted hover:text-rose-400 transition"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => {
                    setActivePrompt(item);
                    navigate('/app/generator');
                  }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-highlight hover:underline"
                >
                  Open in Studio <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
