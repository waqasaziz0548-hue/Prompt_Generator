import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { usePromptStore } from '@/store/usePromptStore';

export function ToastContainer() {
  const { toasts, dismissToast } = usePromptStore();

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            className="flex items-center gap-3 rounded-xl border border-border bg-surface/95 px-4 py-3 text-sm text-textPrimary shadow-card backdrop-blur-md"
          >
            {toast.type === 'success' && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
            {toast.type === 'info' && <Info className="h-4 w-4 text-accent" />}
            {toast.type === 'error' && <AlertCircle className="h-4 w-4 text-rose-400" />}
            <span>{toast.title}</span>
            <button onClick={() => dismissToast(toast.id)} className="ml-2 text-textMuted hover:text-textPrimary">
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
