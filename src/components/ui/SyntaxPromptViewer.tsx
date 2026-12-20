import { cn } from '@/utils/cn';

interface SyntaxPromptViewerProps {
  content: string;
  className?: string;
}

export function SyntaxPromptViewer({ content, className }: SyntaxPromptViewerProps) {
  const lines = content.split('\n');

  return (
    <div className={cn('font-mono text-[13px] leading-relaxed text-[#E2E8F0] space-y-0.5', className)}>
      {lines.map((line, idx) => {
        if (line.trim().startsWith('#')) {
          return (
            <div key={idx} className="pt-2 first:pt-0 syntax-heading">
              {line}
            </div>
          );
        }
        if (line.trim().startsWith('-') || /^\d+\./.test(line.trim())) {
          return (
            <div key={idx} className="pl-2 text-[#CBD5E1]">
              <span className="syntax-bullet">{line.slice(0, line.indexOf(' ') + 1)}</span>
              {line.slice(line.indexOf(' ') + 1)}
            </div>
          );
        }
        if (!line.trim()) {
          return <div key={idx} className="h-2" />;
        }
        return (
          <div key={idx} className="text-[#CBD5E1]">
            {line}
          </div>
        );
      })}
    </div>
  );
}
