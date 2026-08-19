"use client";

import { useState } from "react";
import { CONCEPTS, CONCEPT_QUESTIONS } from "@/lib/constants";

interface ConceptPracticeScreenProps {
  conceptId: string;
  onComplete: (conceptId: string) => void;
  onAskChatbot: (question: string) => void;
  onBack: () => void;
}

export default function ConceptPracticeScreen({
  conceptId,
  onComplete,
  onAskChatbot,
  onBack,
}: ConceptPracticeScreenProps) {
  const concept = CONCEPTS.find((c) => c.id === conceptId);
  const questions = CONCEPT_QUESTIONS.filter((q) => q.conceptId === conceptId);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[index];
  const isLast = index === questions.length - 1;
  const answered = selected !== null;

  function handleSelect(choiceIdx: number) {
    if (answered) return;
    setSelected(choiceIdx);
    if (choiceIdx === question.answerIndex) {
      setCorrectCount((c) => c + 1);
    }
  }

  function handleNext() {
    if (isLast) {
      setFinished(true);
      onComplete(conceptId);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  }

  if (finished) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-paper px-6 text-center">
        <span className="text-5xl">🎉</span>
        <p className="text-[18px] font-semibold text-midnight-ink">
          {concept?.title} 개념 클리어!
        </p>
        <p className="text-[14px] text-slate">
          {questions.length}문제 중 {correctCount}문제를 맞혔어요.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="mt-4 w-full rounded-buttons bg-cobalt-surface px-4 py-2.5 text-sm font-medium text-paper"
        >
          개념 지도로 돌아가기
        </button>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col bg-paper">
      <header className="shrink-0 border-b border-frost-border bg-paper px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label="개념 지도로"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-inputs text-midnight-ink hover:bg-lavender-wash"
          >
            ←
          </button>
          <div className="flex-1">
            <p className="text-[15px] font-semibold leading-tight text-midnight-ink">
              {concept?.title}
            </p>
            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-tags bg-lavender-wash">
              <div
                className="h-full rounded-tags bg-cobalt-surface transition-all duration-300"
                style={{
                  width: `${((index + (answered ? 1 : 0)) / questions.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-5 py-6">
        <p className="text-[12.5px] font-medium text-slate">
          {index + 1} / {questions.length}
        </p>
        <p className="mt-2 text-[17px] font-semibold leading-snug text-midnight-ink">
          {question.question}
        </p>

        <div className="mt-5 flex flex-col gap-2.5">
          {question.choices.map((choice, idx) => {
            const isCorrect = idx === question.answerIndex;
            const isSelected = idx === selected;

            let style =
              "border-frost-border bg-paper text-midnight-ink hover:bg-lavender-wash/60";
            if (answered && isCorrect) {
              style = "border-emerald-500 bg-emerald-50 text-emerald-700";
            } else if (answered && isSelected && !isCorrect) {
              style = "border-red-400 bg-red-50 text-red-600";
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelect(idx)}
                disabled={answered}
                className={`rounded-cards border px-4 py-3 text-left text-[14.5px] font-medium transition-colors ${style}`}
              >
                {choice}
              </button>
            );
          })}
        </div>

        {answered && (
          <div className="mt-4 rounded-cards border border-frost-border bg-lavender-wash px-3.5 py-3 text-[13.5px] leading-relaxed text-midnight-ink">
            💡 {question.explanation}
          </div>
        )}
      </div>

      <div className="shrink-0 border-t border-frost-border px-5 py-4">
        <button
          type="button"
          onClick={() => onAskChatbot(question.question)}
          className="mb-2 w-full rounded-buttons border border-frost-border px-4 py-2.5 text-sm font-medium text-midnight-ink hover:bg-lavender-wash"
        >
          🙋 모르겠어요, 챗봇에게 물어보기
        </button>
        <button
          type="button"
          onClick={handleNext}
          disabled={!answered}
          className="w-full rounded-buttons bg-cobalt-surface px-4 py-2.5 text-sm font-medium text-paper disabled:opacity-40"
        >
          {isLast ? "완료하기" : "다음 문제"}
        </button>
      </div>
    </div>
  );
}
