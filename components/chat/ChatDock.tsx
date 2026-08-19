"use client";

import { useEffect, useRef, useState } from "react";
import ChatBubble from "@/components/ChatBubble";
import InputBar from "@/components/InputBar";
import {
  DEFAULT_QUESTION,
  INPUT_PLACEHOLDER_FIRST,
  INPUT_PLACEHOLDER_FOLLOW_UP,
} from "@/lib/constants";
import type { ChatMessage, ChatResponseBody, UserProfile } from "@/types";

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function buildWelcomeMessage(profile: UserProfile): ChatMessage {
  return {
    id: "welcome",
    role: "assistant",
    content: `안녕하세요, ${profile.nickname}님! 수학 문제를 입력하면 문제 요약부터 풀이 과정, 핵심 개념, 학습 방법까지 4단계로 알려드려요 🙂`,
    createdAt: new Date().toISOString(),
  };
}

interface ChatDockProps {
  profile: UserProfile;
  // 외부(개념 깨기 "모르겠어요" 등)에서 채팅창을 열어달라는 요청.
  // id가 바뀔 때마다 새로운 요청으로 간주해 전체 화면으로 열고, question이 있으면 입력창에 채운다.
  openRequest?: { id: number; question?: string };
}

export default function ChatDock({ profile, openRequest }: ChatDockProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    buildWelcomeMessage(profile),
  ]);
  const [inputValue, setInputValue] = useState(DEFAULT_QUESTION);
  const [isSending, setIsSending] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openRequest) return;
    setIsOpen(true);
    if (openRequest.question) setInputValue(openRequest.question);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openRequest?.id]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isOpen]);

  async function handleSend(text: string) {
    const question = text.trim();
    if (!question || isSending) return;

    // 질문을 보내면 전체 화면 채팅으로 전환
    setIsOpen(true);

    const userMessage: ChatMessage = {
      id: createId(),
      role: "user",
      content: question,
      createdAt: new Date().toISOString(),
    };
    const loadingMessage: ChatMessage = {
      id: createId(),
      role: "assistant",
      content: "",
      createdAt: new Date().toISOString(),
      isLoading: true,
    };

    setMessages((prev) => [...prev, userMessage, loadingMessage]);
    setInputValue("");
    setIsSending(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });

      let answer: string;
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        answer = `⚠️ ${err.error ?? "답변을 가져오는 데 실패했습니다."}`;
      } else {
        const data: ChatResponseBody = await res.json();
        answer = data.answer;
      }

      setMessages((prev) =>
        prev.map((m) =>
          m.id === loadingMessage.id
            ? { ...m, content: answer, isLoading: false }
            : m
        )
      );
    } catch {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === loadingMessage.id
            ? {
                ...m,
                content: "⚠️ 네트워크 오류로 답변을 가져오지 못했습니다.",
                isLoading: false,
              }
            : m
        )
      );
    } finally {
      setIsSending(false);
    }
  }

  // 한 번이라도 질문을 보낸 적이 있으면 안내 문구를 "더 물어보기" 느낌으로 전환
  const hasAsked = messages.some((m) => m.role === "user");
  const inputPlaceholder = hasAsked
    ? INPUT_PLACEHOLDER_FOLLOW_UP
    : INPUT_PLACEHOLDER_FIRST;

  // 전체 화면 대화 모드
  if (isOpen) {
    return (
      <div className="absolute inset-0 z-30 flex flex-col bg-paper">
        <header className="shrink-0 border-b border-frost-border bg-paper px-4 py-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="닫기"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-inputs text-midnight-ink hover:bg-lavender-wash"
            >
              ←
            </button>
            <div className="flex h-9 w-9 items-center justify-center rounded-inputs bg-cobalt-surface text-paper">
              <span className="text-lg">∑</span>
            </div>
            <div>
              <p className="text-[15px] font-semibold leading-tight tracking-[0.004em] text-midnight-ink">
                수학 풀이 챗봇
              </p>
              <p className="text-xs leading-tight text-slate">
                문제를 입력하면 4단계로 풀어드려요
              </p>
            </div>
          </div>
        </header>

        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto bg-lavender-wash py-2"
        >
          {messages.map((message, idx) => (
            <ChatBubble
              key={message.id}
              message={message}
              onAskFollowUp={
                idx === messages.length - 1 && !message.isLoading
                  ? (q) => handleSend(q)
                  : undefined
              }
            />
          ))}
        </div>

        <InputBar
          value={inputValue}
          onChange={setInputValue}
          onSend={handleSend}
          disabled={isSending}
          placeholder={inputPlaceholder}
        />
      </div>
    );
  }

  // 기본 상태: 탭바 바로 위에 고정된 입력줄만 노출
  return (
    <div className="shrink-0">
      <InputBar
        value={inputValue}
        onChange={setInputValue}
        onSend={handleSend}
        disabled={isSending}
        placeholder={inputPlaceholder}
      />
    </div>
  );
}
