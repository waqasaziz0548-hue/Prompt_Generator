import { Check } from 'lucide-react';
import { AI_MODELS } from '@/services/mockData';
import { usePromptStore } from '@/store/usePromptStore';

export function ModelsPage() {
  const { selectedModel, setSelectedModel, addToast } = usePromptStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">AI Model Adaptation</h1>
        <p className="text-sm text-textSecondary mt-1">
          Select your default target model for tailored prompt syntax and structure.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {AI_MODELS.map((m) => {
          const isActive = selectedModel === m.id;
          return (
            <div
              key={m.id}
              onClick={() => {
                setSelectedModel(m.id);
                addToast(`Default model set to ${m.name}`);
              }}
              className={`cursor-pointer rounded-2xl border p-5 transition ${
                isActive
                  ? 'border-primary bg-primary/10 shadow-glow'
                  : 'border-border bg-secondary hover:border-primary/40'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: m.color }} />
                  <h3 className="text-sm font-semibold text-textPrimary">{m.name}</h3>
                </div>
                {isActive && <Check className="h-4 w-4 text-highlight" />}
              </div>
              <p className="text-xs text-textSecondary leading-relaxed mb-4">{m.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {m.bestFor.map((tag) => (
                  <span key={tag} className="rounded-md bg-surface border border-border px-2 py-0.5 text-[10px] text-textSecondary">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
