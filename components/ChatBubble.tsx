import { FOLLOW_UP_QUESTIONS } from "@/lib/constants";
import type { ChatMessage } from "@/types";

// AI 응답 마크다운 텍스트를 "## 1. 문제 요약" 같은 섹션 헤더 기준으로 파싱해서
// 4단계 구조 카드로 나눠 보여준다.
interface ParsedSection {
  title: string;
  body: string;
}

function parseSections(content: string): ParsedSection[] {
  const lines = content.split("\n");
  const sections: ParsedSection[] = [];
  let current: ParsedSection | null = null;

  for (const line of lines) {
    const headerMatch = line.match(/^##\s*\d*\.?\s*(.+)$/);
    if (headerMatch) {
      if (current) sections.push(current);
      current = { title: headerMatch[1].trim(), body: "" };
    } else if (current) {
      current.body += line + "\n";
    }
  }
  if (current) sections.push(current);

  // 섹션 헤더를 못 찾은 경우(일반 대화형 텍스트) 전체를 그대로 보여준다.
  if (sections.length === 0) {
    return [{ title: "", body: content }];
  }
  return sections;
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-4 py-3">
      <span className="h-2 w-2 animate-bounce rounded-full bg-mist [animation-delay:-0.3s]" />
      <span className="h-2 w-2 animate-bounce rounded-full bg-mist [animation-delay:-0.15s]" />
      <span className="h-2 w-2 animate-bounce rounded-full bg-mist" />
    </div>
  );
}

interface ChatBubbleProps {
  message: ChatMessage;
  onAskFollowUp?: (question: string) => void;
}

export default function ChatBubble({ message, onAskFollowUp }: ChatBubbleProps) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex justify-end px-3 py-1.5">
        <div className="max-w-[85%] rounded-cards rounded-tr-sm bg-cobalt-surface px-4 py-2.5 text-[15px] leading-relaxed text-paper">
          {message.content}
        </div>
      </div>
    );
  }

  // AI 메시지 - 로딩(타이핑 인디케이터)
  if (message.isLoading) {
    return (
      <div className="flex justify-start px-3 py-1.5">
        <div className="max-w-[90%] rounded-cards rounded-tl-sm border border-frost-border bg-paper">
          <TypingIndicator />
        </div>
      </div>
    );
  }

  const sections = parseSections(message.content);
  const isPlainText = sections.length === 1 && sections[0].title === "";

  // 헤더 구조가 없는 일반 대화형 메시지(예: 첫 인사)는 단순 말풍선으로 표시
  if (isPlainText) {
    return (
      <div className="flex justify-start px-3 py-1.5">
        <div className="max-w-[90%] rounded-cards rounded-tl-sm border border-frost-border bg-paper px-4 py-2.5 text-[15px] leading-relaxed text-midnight-ink">
          {sections[0].body.trim()}
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start px-3 py-1.5">
      <div className="w-full max-w-[92%] space-y-2">
        {sections.map((section, idx) => (
          <div
            key={idx}
            className="rounded-cards border border-frost-border bg-paper px-3.5 py-3"
          >
            {section.title && (
              <div className="mb-1.5 flex items-center gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-electric-blue text-[11px] font-semibold text-electric-blue">
                  {idx + 1}
                </span>
                <span className="text-[13px] font-medium tracking-[0.004em] text-midnight-ink">
                  {section.title}
                </span>
              </div>
            )}
            <div className="whitespace-pre-wrap text-[14.5px] leading-relaxed text-midnight-ink">
              {section.body.trim()}
            </div>
          </div>
        ))}

        {/* 이어서 물어볼 수 있는 예시 후속 질문 */}
        {onAskFollowUp && (
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {FOLLOW_UP_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => onAskFollowUp(q)}
                className="rounded-tags border border-frost-border bg-paper px-2.5 py-1 text-[12px] font-medium text-electric-blue hover:bg-lavender-wash"
              >
                {q}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
