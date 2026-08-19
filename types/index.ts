// 채팅/메시지 관련 타입 정의
// 추후 Supabase로 전환 시 messages 테이블 컬럼과 1:1로 매핑되도록
// 필드 구성을 명확히 분리해서 유지한다.

export type MessageRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: string; // ISO 8601 문자열 (Supabase timestamptz와 호환)
  isLoading?: boolean; // AI 응답 대기 중(타이핑 인디케이터) 여부 - 클라이언트 전용 플래그
}

export type DeviceType = "mobile" | "tablet";

export interface DevicePreset {
  id: DeviceType;
  label: string;
  width: number; // px
  height: number; // px
}

export interface ExamplePrompt {
  id: string;
  label: string; // 칩에 표시되는 짧은 이름
  prompt: string; // 실제로 입력창에 채워질 문제 텍스트
}

// /api/chat 요청/응답 바디 타입
export interface ChatRequestBody {
  question: string;
}

export interface ChatResponseBody {
  answer: string;
}

// ---------------------------------------------------------------------------
// 온보딩 / 유저 프로필
// 추후 Supabase의 users(profiles) 테이블로 옮기기 쉽도록 필드를 명확히 분리한다.
// ---------------------------------------------------------------------------

export type UserCategory = "student" | "worker" | "other";

export type LearningLevel = "beginner" | "intermediate" | "advanced";

// 로그인 방식: 이메일(목업) 또는 SNS 소셜 로그인
export type AuthProvider = "email" | "kakao" | "google";

export interface UserProfile {
  id: string;
  nickname: string;
  email?: string; // 로그인 사용자의 경우에만 존재 (목업 로그인)
  authProvider: AuthProvider;
  category: UserCategory;
  level: LearningLevel;
  createdAt: string; // ISO 8601
}

export interface CategoryOption {
  id: UserCategory;
  label: string;
  description: string;
  icon: string;
}

export interface LevelOption {
  id: LearningLevel;
  label: string;
  description: string;
}

// 화면 전환 상태: 로그인 -> (신규가입: 온보딩 / 재로그인: 수준 체크) -> 메인(탭) -> 개념 깨기/순위
// 챗봇은 탭이 아니라 메인 화면 하단(탭바 바로 위)에 고정된 채팅창으로 존재한다.
// 학습 수준은 새로고침 후 다시 로그인할 때마다 매번 새로 체크한다(닉네임/카테고리와 달리 세션 간 기억하지 않음).
export type AppView =
  | "login"
  | "onboarding"
  | "levelCheck"
  | "main"
  | "concepts"
  | "practice"
  | "leaderboard";

// 메인 화면 하단 탭바 구성 (챗봇은 탭이 아닌 별도의 고정 채팅창)
export type MainTab = "home" | "groups" | "community" | "mypage";

// ---------------------------------------------------------------------------
// 온라인 스터디 그룹
// ---------------------------------------------------------------------------

export interface StudyGroup {
  id: string;
  name: string;
  subject: string; // 예: "수능 수학 I", "코딩테스트 수학"
  level: LearningLevel;
  memberCount: number;
  schedule: string; // 예: "매주 화·목 21:00"
  tag: string; // 칩으로 표시되는 짧은 분류
}

// ---------------------------------------------------------------------------
// 커뮤니티 게시글
// ---------------------------------------------------------------------------

export interface CommunityPost {
  id: string;
  authorName: string;
  title: string;
  content: string;
  createdAt: string; // ISO 8601
  likeCount: number;
  commentCount: number;
  tag: string;
}

// ---------------------------------------------------------------------------
// 개념 깨기 (듀오링고 스타일 스킬 트리)
// ---------------------------------------------------------------------------

export interface ConceptNode {
  id: string;
  order: number; // 스킬 트리 상 순서 (1부터). 이전 개념을 깨야 다음이 열림
  title: string;
  subject: string;
  icon: string;
}

// 개념 상태는 저장하지 않고, completedConceptIds를 기준으로 매번 계산한다.
export type ConceptStatus = "locked" | "available" | "completed";

export interface ConceptQuestion {
  id: string;
  conceptId: string;
  question: string;
  choices: string[];
  answerIndex: number;
  explanation: string;
}

// ---------------------------------------------------------------------------
// 개념 깨기 순위표 (리더보드)
// ---------------------------------------------------------------------------

export interface LeaderboardEntry {
  id: string;
  nickname: string;
  clearedCount: number; // 클리어한 개념 수
  isCurrentUser?: boolean; // 목데이터에는 없고, 렌더링 시 현재 유저에만 표시
}

// ---------------------------------------------------------------------------
// 공부시간 순위표
// ---------------------------------------------------------------------------

export interface StudyLeaderboardEntry {
  id: string;
  nickname: string;
  minutes: number; // 누적 공부시간(분)
  isCurrentUser?: boolean;
}

// 하루치 공부시간 기록 (추후 Supabase study_logs 테이블로 대체 예정)
export interface StudyLogEntry {
  date: string; // YYYY-MM-DD
  seconds: number;
}
