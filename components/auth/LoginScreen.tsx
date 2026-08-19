"use client";

import { useState } from "react";
import type { AuthProvider } from "@/types";

interface LoginScreenProps {
  onLogin: () => void;
  onSnsLogin: (provider: AuthProvider) => void;
  onGoSignup: () => void;
}

function KakaoIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
      <path
        fill="#391B1B"
        d="M12 3C6.48 3 2 6.48 2 10.78c0 2.72 1.83 5.11 4.6 6.5-.2.75-.73 2.74-.84 3.16-.13.52.19.51.4.37.16-.11 2.6-1.77 3.65-2.49.7.1 1.42.16 2.19.16 5.52 0 10-3.48 10-7.78S17.52 3 12 3Z"
      />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.08-1.66-.22-2.45H12v4.64h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.57-5.17 3.57-8.82Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.88-3c-1.08.72-2.46 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.26v3.11A11.99 11.99 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.28A7.2 7.2 0 0 1 4.89 12c0-.79.14-1.56.38-2.28V6.61H1.26A11.99 11.99 0 0 0 0 12c0 1.94.46 3.77 1.26 5.39l4.01-3.11Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.61 4.58 1.79l3.44-3.44C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.26 6.61l4.01 3.11C6.22 6.88 8.87 4.77 12 4.77Z"
      />
    </svg>
  );
}

// 프로토타입 목업 로그인 화면 - 실제 인증은 수행하지 않음
export default function LoginScreen({
  onLogin,
  onSnsLogin,
  onGoSignup,
}: LoginScreenProps) {
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="flex h-full w-full flex-col bg-paper px-6 py-10">
      <div className="flex flex-1 flex-col justify-center">
        <div className="mb-8 flex items-center gap-2">
          <span className="flex h-11 w-11 items-center justify-center rounded-inputs bg-cobalt-surface text-xl text-paper">
            ∑
          </span>
          <div>
            <p className="text-[17px] font-bold leading-tight text-midnight-ink">
              수학 풀이 챗봇
            </p>
            <p className="text-xs leading-tight text-slate">
              문제를 입력하면 4단계로 풀어드려요
            </p>
          </div>
        </div>

        <h1 className="text-[22px] font-bold leading-snug text-midnight-ink">
          다시 만나서 반가워요
        </h1>
        <p className="mt-1 text-[14px] text-slate">
          간편하게 SNS 계정으로 로그인해보세요.
        </p>

        {/* SNS 로그인 */}
        <div className="mt-7 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => onSnsLogin("kakao")}
            className="flex w-full items-center justify-center gap-2 rounded-buttons bg-[#FEE500] px-4 py-3 text-[15px] font-semibold text-[#391B1B]"
          >
            <KakaoIcon />
            카카오로 로그인
          </button>
          <button
            type="button"
            onClick={() => onSnsLogin("google")}
            className="flex w-full items-center justify-center gap-2 rounded-buttons border border-frost-border bg-paper px-4 py-3 text-[15px] font-medium text-midnight-ink"
          >
            <GoogleIcon />
            Google로 로그인
          </button>

          {/* 일반(이메일) 로그인 진입 */}
          {!showEmailForm && (
            <button
              type="button"
              onClick={() => setShowEmailForm(true)}
              className="w-full rounded-buttons px-4 py-2.5 text-[13.5px] font-medium text-slate hover:text-midnight-ink"
            >
              다른 방법으로 시작하기
            </button>
          )}
        </div>

        {/* 일반(이메일) 로그인 + 회원가입 */}
        {showEmailForm && (
          <div className="mt-4 rounded-cards border border-frost-border bg-paper p-4">
            <div className="flex flex-col gap-3">
              <div>
                <label className="mb-1.5 block text-[13px] font-medium text-midnight-ink">
                  이메일
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-inputs border border-frost-border px-3.5 py-2.5 text-[15px] text-midnight-ink outline-none focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/20"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-medium text-midnight-ink">
                  비밀번호
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-inputs border border-frost-border px-3.5 py-2.5 text-[15px] text-midnight-ink outline-none focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/20"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={onLogin}
              className="mt-4 w-full rounded-buttons bg-cobalt-surface px-4 py-2.5 text-[14px] font-medium text-paper"
            >
              이메일로 로그인
            </button>

            <p className="mt-3 text-center text-[13px] text-slate">
              처음이신가요?{" "}
              <button
                type="button"
                onClick={onGoSignup}
                className="font-medium text-electric-blue"
              >
                회원가입하고 시작하기
              </button>
            </p>
          </div>
        )}
      </div>

      <p className="text-center text-[11px] text-mist">
        ※ 프로토타입 데모 화면입니다. 실제 계정 인증은 이루어지지 않습니다.
      </p>
    </div>
  );
}
