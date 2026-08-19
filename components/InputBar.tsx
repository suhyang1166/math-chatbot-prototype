import { EXAMPLE_PROMPTS, INPUT_PLACEHOLDER_FIRST } from "@/lib/constants";

interface InputBarProps {
  value: string;
  onChange: (value: string) => void;
  onSend: (text: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export default function InputBar({
  value,
  onChange,
  onSend,
  disabled,
  placeholder = INPUT_PLACEHOLDER_FIRST,
}: InputBarProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim() || disabled) return;
    onSend(value);
  };

  return (
    <div className="border-t border-frost-border bg-paper px-3 pb-3 pt-2.5">
      {/* 예시 문제 칩 */}
      <div className="mb-2 flex flex-wrap gap-1.5">
        {EXAMPLE_PROMPTS.map((example) => (
          <button
            key={example.id}
            type="button"
            onClick={() => onChange(example.prompt)}
            disabled={disabled}
            className="rounded-tags bg-lavender-wash px-3 py-1 text-xs font-medium text-midnight-ink transition-colors hover:bg-frost-border disabled:opacity-50"
          >
            {example.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex items-end gap-2">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          rows={2}
          placeholder={placeholder}
          className="min-h-[44px] flex-1 resize-none rounded-inputs border border-frost-border px-3.5 py-2.5 text-[15px] leading-relaxed text-midnight-ink outline-none focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/20 disabled:bg-lavender-wash"
        />
        <button
          type="submit"
          disabled={disabled || !value.trim()}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-tags bg-cobalt-surface text-paper transition-opacity hover:opacity-90 disabled:opacity-40"
          aria-label="전송"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-5 w-5"
          >
            <path d="M2.94 2.94a1.5 1.5 0 0 1 1.63-.33l17 7a1.5 1.5 0 0 1 0 2.78l-17 7a1.5 1.5 0 0 1-2.07-1.75L4.31 12 .5 6.36a1.5 1.5 0 0 1 .13-3.16l2.31-.26Z" />
          </svg>
        </button>
      </form>
    </div>
  );
}
