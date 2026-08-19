"use client";

import { useState } from "react";
import { CATEGORY_OPTIONS, LEVEL_OPTIONS } from "@/lib/constants";
import { generateNickname } from "@/lib/nickname";
import type { LearningLevel, UserCategory, UserProfile } from "@/types";

interface OnboardingFlowProps {
  onComplete: (profile: UserProfile) => void;
}

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [nickname, setNickname] = useState(generateNickname);
  const [category, setCategory] = useState<UserCategory | null>(null);
  const [level, setLevel] = useState<LearningLevel | null>(null);

  const step1Valid = category !== null;

  function handleSubmit() {
    if (!category || !level) return;
    onComplete({
      id: createId(),
      nickname: nickname.trim(),
      authProvider: "email",
      category,
      level,
      createdAt: new Date().toISOString(),
    });
  }

  return (
    <div className="flex h-full w-full flex-col bg-paper">
      {/* 진행 상태 */}
      <div className="shrink-0 px-5 pt-6">
        <div className="mb-1 flex items-center justify-between text-xs font-medium text-slate">
          <span>{step === 1 ? "1 / 2 · 기본 정보" : "2 / 2 · 학습 수준"}</span>
          <span>{step === 1 ? "50%" : "100%"}</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-tags bg-lavender-wash">
          <div
            className="h-full rounded-tags bg-cobalt-surface transition-all duration-300"
            style={{ width: step === 1 ? "50%" : "100%" }}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-6">
        {step === 1 ? (
          <div>
            <h2 className="text-[20px] font-semibold tracking-[0.006em] text-midnight-ink">
              반가워요! 먼저 알려주세요
            </h2>
            <p className="mt-1 text-[14px] leading-relaxed text-slate">
              어떤 목적으로 공부하시는지 알려주시면 맞춤 학습을 도와드릴게요.
            </p>

            <label className="mb-1.5 mt-6 block text-[13px] font-medium text-midnight-ink">
              내 닉네임
            </label>
            <div className="flex items-center justify-between rounded-inputs border border-frost-border bg-lavender-wash px-3.5 py-2.5">
              <span className="text-[15px] font-medium text-midnight-ink">
                {nickname}
              </span>
              <button
                type="button"
                onClick={() => setNickname(generateNickname())}
                className="rounded-tags bg-paper px-2.5 py-1 text-[12px] font-medium text-electric-blue"
              >
                🔄 다시 생성
              </button>
            </div>

            <p className="mb-2 mt-6 text-[13px] font-medium text-midnight-ink">
              어떤 분야에서 공부 중이신가요?
            </p>
            <div className="flex flex-col gap-2">
              {CATEGORY_OPTIONS.map((opt) => {
                const active = category === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCategory(opt.id)}
                    className={`flex items-center gap-3 rounded-cards border px-3.5 py-3 text-left transition-colors ${
                      active
                        ? "border-electric-blue bg-lavender-wash"
                        : "border-frost-border bg-paper hover:bg-lavender-wash/60"
                    }`}
                  >
                    <span className="text-xl">{opt.icon}</span>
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
        ) : (
          <div>
            <h2 className="text-[20px] font-semibold tracking-[0.006em] text-midnight-ink">
              현재 수학 학습 수준은요?
            </h2>
            <p className="mt-1 text-[14px] leading-relaxed text-slate">
              선택하신 수준에 맞춰 풀이 설명의 깊이를 조절해드려요.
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
        )}
      </div>

      {/* 하단 액션 */}
      <div className="shrink-0 border-t border-frost-border px-5 py-4">
        <div className="flex gap-2">
          {step === 2 && (
            <button
              type="button"
              onClick={() => setStep(1)}
              className="rounded-buttons border border-frost-border px-4 py-2.5 text-sm font-medium text-midnight-ink"
            >
              이전
            </button>
          )}
          {step === 1 ? (
            <button
              type="button"
              onClick={() => step1Valid && setStep(2)}
              disabled={!step1Valid}
              className="flex-1 rounded-buttons bg-cobalt-surface px-4 py-2.5 text-sm font-medium text-paper disabled:opacity-40"
            >
              다음
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!level}
              className="flex-1 rounded-buttons bg-cobalt-surface px-4 py-2.5 text-sm font-medium text-paper disabled:opacity-40"
            >
              시작하기
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
