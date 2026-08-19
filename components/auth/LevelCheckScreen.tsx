"use client";

import { useState } from "react";
import { LEVEL_OPTIONS } from "@/lib/constants";
import type { LearningLevel } from "@/types";

interface LevelCheckScreenProps {
  nickname: string;
  onComplete: (level: LearningLevel) => void;
}

// 재로그인 시 매번 새로 확인하는 학습 수준 체크 화면
// (닉네임/카테고리와 달리 새로고침 후 다시 로그인할 때마다 반복된다)
export default function LevelCheckScreen({
  nickname,
  onComplete,
}: LevelCheckScreenProps) {
  const [level, setLevel] = useState<LearningLevel | null>(null);

  return (
    <div className="flex h-full w-full flex-col bg-paper">
      <div className="flex-1 overflow-y-auto px-5 py-8">
        <p className="text-[13px] font-medium text-slate">
          {nickname}님, 다시 만나서 반가워요
        </p>
        <h2 className="mt-1 text-[20px] font-semibold tracking-[0.006em] text-midnight-ink">
          오늘 학습 수준은 어느 정도인가요?
        </h2>
        <p className="mt-1 text-[14px] leading-relaxed text-slate">
          매번 확인해서 그날그날 풀이 설명의 깊이를 맞춰드려요.
        </p>

        <div className="mt-6 flex flex-col gap-2">
          {LEVEL_OPTIONS.map((opt) => {
            const active = level === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLevel(opt.id)}
                className={`flex items-center gap-3 rounded-cards border px-3.5 py-3 text-left transition-colors ${
                  active
                    ? "border-electric-blue bg-lavender-wash"
                    : "border-frost-border bg-paper hover:bg-lavender-wash/60"
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold ${
                    active
                      ? "border-electric-blue text-electric-blue"
                      : "border-frost-border text-slate"
                  }`}
                >
                  {opt.label[0]}
                </span>
                <span>
                  <span className="block text-[14.5px] font-medium text-midnight-ink">
                    {opt.label}
                  </span>
                  <span className="block text-[12.5px] text-slate">
                    {opt.description}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="shrink-0 border-t border-frost-border px-5 py-4">
        <button
          type="button"
          onClick={() => level && onComplete(level)}
          disabled={!level}
          className="w-full rounded-buttons bg-cobalt-surface px-4 py-2.5 text-sm font-medium text-paper disabled:opacity-40"
        >
          시작하기
        </button>
      </div>
    </div>
  );
}
