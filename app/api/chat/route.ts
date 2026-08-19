import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import type { ChatRequestBody, ChatResponseBody } from "@/types";

// 모델명도 환경변수로 오버라이드 가능하게 하되, 기본값은 지정된 모델 사용
const MODEL = process.env.OPENAI_MODEL || "gpt-5.6-luna";

// 서버 사이드에서만 API 키를 사용 (클라이언트에 절대 노출하지 않음)
// 빌드 시점에는 환경변수가 없을 수 있으므로 요청 시점에 지연 생성한다.
let client: OpenAI | null = null;
function getClient() {
  if (!client) {
    client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
  return client;
}

const SYSTEM_PROMPT = `당신은 중고등학생을 가르치는 친절하고 신뢰감 있는 수학 선생님 챗봇입니다.
사용자가 입력한 수학 문제에 대해 반드시 아래 4단계 구조를 마크다운으로 작성해 답변하세요.
각 섹션 제목은 반드시 아래 형식(##으로 시작)을 정확히 지켜주세요.

## 1. 문제 요약
(문제가 무엇을 묻고 있는지 한두 문장으로 간결하게 요약)

## 2. 풀이 과정
(단계별로 번호를 매겨 논리적으로 설명. 필요한 경우 수식을 명확히 표기)

## 3. 핵심 개념
(이 문제를 푸는 데 사용된 핵심 수학 개념을 정리)

## 4. 개념 공부 방법 제안
(해당 개념을 확실히 익히기 위한 학습 방법이나 추천 학습 순서를 제안)

수식은 읽기 쉽게 텍스트로 표기하고, 설명은 명확하고 간결하게 작성하세요.`;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ChatRequestBody;
    const question = body?.question?.trim();

    if (!question) {
      return NextResponse.json(
        { error: "문제 내용이 비어 있습니다." },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "서버에 OPENAI_API_KEY가 설정되어 있지 않습니다." },
        { status: 500 }
      );
    }

    const completion = await getClient().chat.completions.create({
      model: MODEL,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: question },
      ],
    });

    const answer = completion.choices[0]?.message?.content ?? "";

    const response: ChatResponseBody = { answer };
    return NextResponse.json(response);
  } catch (err) {
    console.error("[/api/chat] Error:", err);
    return NextResponse.json(
      { error: "답변을 생성하는 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
