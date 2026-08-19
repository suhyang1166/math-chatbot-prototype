import type {
  CategoryOption,
  CommunityPost,
  ConceptNode,
  ConceptQuestion,
  DevicePreset,
  ExamplePrompt,
  LeaderboardEntry,
  LevelOption,
  StudyGroup,
  StudyLeaderboardEntry,
} from "@/types";

// 화면 전환용 디바이스 프리셋 (모바일 우선, 태블릿까지만 지원)
export const DEVICE_PRESETS: DevicePreset[] = [
  { id: "mobile", label: "모바일", width: 375, height: 700 },
  { id: "tablet", label: "태블릿", width: 768, height: 900 },
];

// 시연 시 발표자가 타이핑 없이 바로 보여줄 수 있는 기본 예시 문제
export const DEFAULT_QUESTION =
  "이차방정식 x² - 5x + 6 = 0 의 해를 구하시오.";

// 입력창 위/아래에 배치되는 다양한 유형의 예시 문제 칩
export const EXAMPLE_PROMPTS: ExamplePrompt[] = [
  {
    id: "quadratic",
    label: "이차방정식",
    prompt: DEFAULT_QUESTION,
  },
  {
    id: "function",
    label: "함수",
    prompt: "함수 f(x) = 2x + 3 에 대해 f(5)의 값을 구하시오.",
  },
  {
    id: "probability",
    label: "확률",
    prompt: "주사위를 두 번 던질 때, 나온 눈의 합이 7이 될 확률을 구하시오.",
  },
  {
    id: "geometry",
    label: "도형",
    prompt: "밑변이 6cm, 높이가 4cm인 삼각형의 넓이를 구하시오.",
  },
];

// 입력창이 비어 있을 때 보여줄 placeholder
// 처음에는 문제 예시를, 한 번이라도 질문을 보낸 뒤에는 "더 물어보기" 느낌으로 안내한다.
export const INPUT_PLACEHOLDER_FIRST =
  "예: 함수 f(x) = 2x + 3 에서 f(5)의 값을 구하시오.";
export const INPUT_PLACEHOLDER_FOLLOW_UP =
  "궁금한 점을 자유롭게 물어보세요";

// 챗봇이 답변을 마친 뒤 이어서 물어볼 수 있도록 제안하는 예시 후속 질문
export const FOLLOW_UP_QUESTIONS: string[] = [
  "비슷한 문제 하나 더 풀어볼래요",
  "더 쉽게 설명해주세요",
  "실생활에서는 어떻게 쓰이나요?",
];

// ---------------------------------------------------------------------------
// 온보딩: 카테고리 / 학습 수준 옵션
// ---------------------------------------------------------------------------

export const CATEGORY_OPTIONS: CategoryOption[] = [
  {
    id: "student",
    label: "학생",
    description: "중·고등학생, 대학생",
    icon: "🎓",
  },
  {
    id: "worker",
    label: "직장인",
    description: "자격증·재취업 준비 등",
    icon: "💼",
  },
  {
    id: "other",
    label: "기타",
    description: "취미로 수학 공부 중",
    icon: "✨",
  },
];

export const LEVEL_OPTIONS: LevelOption[] = [
  {
    id: "beginner",
    label: "기초",
    description: "개념부터 차근차근 설명이 필요해요",
  },
  {
    id: "intermediate",
    label: "보통",
    description: "개념은 알지만 응용문제가 어려워요",
  },
  {
    id: "advanced",
    label: "심화",
    description: "빠른 풀이와 깊은 개념 설명을 원해요",
  },
];

// ---------------------------------------------------------------------------
// 홈 화면: 온라인 스터디 그룹 / 커뮤니티 목데이터
// (추후 Supabase 테이블 study_groups / community_posts 로 대체 예정)
// ---------------------------------------------------------------------------

export const MOCK_STUDY_GROUPS: StudyGroup[] = [
  {
    id: "sg-1",
    name: "수능 수학 I 정복반",
    subject: "고등 수학 I",
    level: "intermediate",
    memberCount: 24,
    schedule: "매주 화·목 21:00",
    tag: "고등",
  },
  {
    id: "sg-2",
    name: "직장인 자격증 수학 스터디",
    subject: "통계 · 확률",
    level: "beginner",
    memberCount: 12,
    schedule: "매주 토 10:00",
    tag: "자격증",
  },
  {
    id: "sg-3",
    name: "심화 미적분 문제풀이반",
    subject: "미적분 II",
    level: "advanced",
    memberCount: 9,
    schedule: "매주 월·수 22:00",
    tag: "심화",
  },
];

export const MOCK_COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: "cp-1",
    authorName: "수학하는고양이",
    title: "이차방정식 근의 공식, 이렇게 외우니 안 까먹어요",
    content:
      "판별식이랑 세트로 묶어서 외우니까 시험장에서도 헷갈리지 않더라고요. 공유합니다!",
    createdAt: new Date().toISOString(),
    likeCount: 18,
    commentCount: 4,
    tag: "꿀팁",
  },
  {
    id: "cp-2",
    authorName: "재취업준비생J",
    title: "확률 개념 스터디 같이 하실 분 구해요",
    content:
      "NCS 수리 영역 확률/통계 파트가 계속 막혀서 같이 문제 풀어주실 분 찾습니다.",
    createdAt: new Date().toISOString(),
    likeCount: 7,
    commentCount: 9,
    tag: "스터디모집",
  },
  {
    id: "cp-3",
    authorName: "도형마스터",
    title: "오늘 챗봇으로 도형 문제 풀어봤는데 설명 진짜 자세해요",
    content: "풀이 과정을 단계별로 보여줘서 어디서 틀렸는지 바로 알겠더라고요.",
    createdAt: new Date().toISOString(),
    likeCount: 25,
    commentCount: 3,
    tag: "후기",
  },
  {
    id: "cp-4",
    authorName: "미적분초보",
    title: "함수 극한 개념 정리 노트 공유해요",
    content:
      "극한의 정의부터 우극한/좌극한까지 표로 정리했어요. 필요하신 분 댓글 남겨주세요.",
    createdAt: new Date().toISOString(),
    likeCount: 32,
    commentCount: 11,
    tag: "자료공유",
  },
  {
    id: "cp-5",
    authorName: "밤샘공부러",
    title: "확률 스터디 그룹 3주차 후기",
    content:
      "매주 문제 풀고 서로 설명해주니까 확실히 이해도가 올라가는 게 느껴져요.",
    createdAt: new Date().toISOString(),
    likeCount: 14,
    commentCount: 5,
    tag: "후기",
  },
  {
    id: "cp-6",
    authorName: "고등수학러버",
    title: "이차함수 그래프 그리는 팁 알려드려요",
    content:
      "꼭짓점 좌표부터 잡고 대칭성 이용하면 훨씬 빠르게 그릴 수 있어요.",
    createdAt: new Date().toISOString(),
    likeCount: 21,
    commentCount: 2,
    tag: "꿀팁",
  },
  {
    id: "cp-7",
    authorName: "자격증준비생",
    title: "통계 파트 헷갈리는 용어 정리했습니다",
    content: "평균/분산/표준편차 차이가 헷갈리시는 분들 참고하세요!",
    createdAt: new Date().toISOString(),
    likeCount: 9,
    commentCount: 1,
    tag: "자료공유",
  },
  {
    id: "cp-8",
    authorName: "도전하는직장인",
    title: "퇴근 후 30분씩 수학 공부한 지 한 달 됐어요",
    content: "짧게라도 매일 하니까 감을 안 잃는 게 제일 좋은 것 같아요.",
    createdAt: new Date().toISOString(),
    likeCount: 40,
    commentCount: 7,
    tag: "후기",
  },
  {
    id: "cp-9",
    authorName: "수학초보탈출",
    title: "삼각함수 처음 배우는데 팁 있을까요?",
    content: "단위원 개념부터 잡아야 한다는데 다들 어떻게 공부하셨나요?",
    createdAt: new Date().toISOString(),
    likeCount: 6,
    commentCount: 13,
    tag: "질문",
  },
  {
    id: "cp-10",
    authorName: "야무진너구리",
    title: "개념 깨기 4개 다 클리어했어요!",
    content: "게임처럼 하니까 지루하지 않고 재밌게 복습했습니다 🎉",
    createdAt: new Date().toISOString(),
    likeCount: 28,
    commentCount: 4,
    tag: "후기",
  },
];

// ---------------------------------------------------------------------------
// 개념 깨기 (듀오링고 스타일 스킬 트리) 목데이터
// ---------------------------------------------------------------------------

export const CONCEPTS: ConceptNode[] = [
  { id: "c-quadratic", order: 1, title: "이차방정식", subject: "대수", icon: "🧮" },
  { id: "c-function", order: 2, title: "함수", subject: "대수", icon: "📈" },
  { id: "c-probability", order: 3, title: "확률", subject: "확률과 통계", icon: "🎲" },
  { id: "c-geometry", order: 4, title: "도형", subject: "기하", icon: "📐" },
];

export const CONCEPT_QUESTIONS: ConceptQuestion[] = [
  {
    id: "q-quad-1",
    conceptId: "c-quadratic",
    question: "x² - 5x + 6 = 0 의 해는?",
    choices: ["x = 1, 6", "x = 2, 3", "x = -2, -3", "x = 0, 5"],
    answerIndex: 1,
    explanation: "(x-2)(x-3)=0 이므로 x=2 또는 x=3 입니다.",
  },
  {
    id: "q-quad-2",
    conceptId: "c-quadratic",
    question: "x² - 4 = 0 의 해는?",
    choices: ["x = 2", "x = -2", "x = 2, -2", "x = 4, -4"],
    answerIndex: 2,
    explanation: "(x-2)(x+2)=0 이므로 x=2 또는 x=-2 입니다.",
  },
  {
    id: "q-func-1",
    conceptId: "c-function",
    question: "f(x) = 3x - 1 일 때, f(2)의 값은?",
    choices: ["3", "5", "6", "7"],
    answerIndex: 1,
    explanation: "f(2) = 3×2 - 1 = 5 입니다.",
  },
  {
    id: "q-func-2",
    conceptId: "c-function",
    question: "f(x) = x² 일 때, f(-3)의 값은?",
    choices: ["-9", "9", "-6", "6"],
    answerIndex: 1,
    explanation: "f(-3) = (-3)² = 9 입니다.",
  },
  {
    id: "q-prob-1",
    conceptId: "c-probability",
    question: "동전 하나를 던질 때 앞면이 나올 확률은?",
    choices: ["1/4", "1/3", "1/2", "1"],
    answerIndex: 2,
    explanation: "동전의 경우의 수는 앞/뒤 2가지이므로 확률은 1/2 입니다.",
  },
  {
    id: "q-prob-2",
    conceptId: "c-probability",
    question: "주사위 하나를 던질 때 짝수 눈이 나올 확률은?",
    choices: ["1/6", "1/3", "1/2", "2/3"],
    answerIndex: 2,
    explanation: "짝수는 2,4,6 총 3가지이므로 3/6 = 1/2 입니다.",
  },
  {
    id: "q-geo-1",
    conceptId: "c-geometry",
    question: "밑변 6cm, 높이 4cm인 삼각형의 넓이는?",
    choices: ["10cm²", "12cm²", "24cm²", "48cm²"],
    answerIndex: 1,
    explanation: "삼각형 넓이 = 밑변×높이÷2 = 6×4÷2 = 12cm² 입니다.",
  },
  {
    id: "q-geo-2",
    conceptId: "c-geometry",
    question: "반지름 3cm인 원의 넓이는? (π 사용)",
    choices: ["3π cm²", "6π cm²", "9π cm²", "12π cm²"],
    answerIndex: 2,
    explanation: "원의 넓이 = π×반지름² = π×9 = 9π cm² 입니다.",
  },
];

// ---------------------------------------------------------------------------
// 개념 깨기 순위표 목데이터 (추후 Supabase leaderboard 뷰로 대체 예정)
// 현재 유저는 실제 completedConceptIds 기반으로 런타임에 이 목록에 합쳐진다.
// ---------------------------------------------------------------------------

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { id: "lb-1", nickname: "부지런한 사자", clearedCount: 4 },
  { id: "lb-2", nickname: "차분한 코알라", clearedCount: 3 },
  { id: "lb-3", nickname: "날쌘 다람쥐", clearedCount: 3 },
  { id: "lb-4", nickname: "명랑한 펭귄", clearedCount: 2 },
  { id: "lb-5", nickname: "야무진 너구리", clearedCount: 1 },
];

// ---------------------------------------------------------------------------
// 공부시간 순위표 목데이터 (추후 Supabase study_logs 집계 뷰로 대체 예정)
// ---------------------------------------------------------------------------

export const MOCK_STUDY_LEADERBOARD: StudyLeaderboardEntry[] = [
  { id: "st-1", nickname: "부지런한 사자", minutes: 96 },
  { id: "st-2", nickname: "성실한 판다", minutes: 74 },
  { id: "st-3", nickname: "꼼꼼한 고양이", minutes: 51 },
  { id: "st-4", nickname: "다정한 토끼", minutes: 33 },
  { id: "st-5", nickname: "명랑한 펭귄", minutes: 18 },
];

// 지난 학습 기록(목데이터, 초) - 오늘 타이머로 쌓는 시간과 합산해 "누적 공부시간"을 보여준다.
// 추후 Supabase study_logs 테이블의 과거 날짜 합계로 대체 예정
export const MOCK_PAST_STUDY_SECONDS = 63 * 60;
