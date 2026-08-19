"use client";

import { useEffect, useState } from "react";
import ConceptMapScreen from "@/components/concepts/ConceptMapScreen";
import ConceptPracticeScreen from "@/components/concepts/ConceptPracticeScreen";
import LeaderboardScreen from "@/components/concepts/LeaderboardScreen";
import DeviceSwitch from "@/components/DeviceSwitch";
import LoginScreen from "@/components/auth/LoginScreen";
import LevelCheckScreen from "@/components/auth/LevelCheckScreen";
import MainShell from "@/components/main/MainShell";
import OnboardingFlow from "@/components/onboarding/OnboardingFlow";
import { CONCEPTS, DEVICE_PRESETS } from "@/lib/constants";
import { generateNickname } from "@/lib/nickname";
import type {
  AppView,
  AuthProvider,
  DeviceType,
  LearningLevel,
  MainTab,
  UserCategory,
  UserProfile,
} from "@/types";

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function Home() {
  const [device, setDevice] = useState<DeviceType>("mobile");
  const [view, setView] = useState<AppView>("login");
  const [mainTab, setMainTab] = useState<MainTab>("home");
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [completedConceptIds, setCompletedConceptIds] = useState<string[]>(
    []
  );
  const [activeConceptId, setActiveConceptId] = useState<string | null>(null);
  const [chatOpenRequest, setChatOpenRequest] = useState<
    { id: number; question?: string } | undefined
  >(undefined);
  const [studySeconds, setStudySeconds] = useState(0);
  const [isStudying, setIsStudying] = useState(false);
  // 로그아웃 후 다시 로그인해도 같은 닉네임/카테고리를 유지하기 위한 "내 계정" 기억값
  // (실제로는 Supabase 계정에 저장될 값 - 프로토타입에서는 세션 동안만 유지)
  // 학습 수준은 여기 포함하지 않는다 - 새로고침 후 재로그인할 때마다 매번 다시 체크한다.
  const [savedNickname, setSavedNickname] = useState<string | null>(null);
  const [savedCategory, setSavedCategory] = useState<UserCategory | null>(
    null
  );
  const [pendingAuthProvider, setPendingAuthProvider] =
    useState<AuthProvider>("email");

  const activePreset = DEVICE_PRESETS.find((d) => d.id === device)!;

  // 오늘의 공부시간: 사용자가 시작/멈춤을 직접 조작 (isStudying=true일 때만 누적)
  useEffect(() => {
    if (!isStudying) return;
    const timer = setInterval(() => {
      setStudySeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isStudying]);

  function handleToggleStudyTimer() {
    setIsStudying((s) => !s);
  }

  // 목업 로그인: 실제 인증 없이 온보딩을 건너뛰지만, 학습 수준은 매번 다시 확인한다.
  // 닉네임/카테고리는 최초 1회만 생성하고 이후 재로그인 시에도 그대로 유지한다.
  function loginWithMockProfile(authProvider: AuthProvider) {
    if (!savedNickname) setSavedNickname(generateNickname());
    setPendingAuthProvider(authProvider);
    setView("levelCheck");
  }

  function handleLevelCheckComplete(level: LearningLevel) {
    setProfile({
      id: createId(),
      nickname: savedNickname ?? generateNickname(),
      authProvider: pendingAuthProvider,
      category: savedCategory ?? "student",
      level,
      createdAt: new Date().toISOString(),
    });
    setView("main");
  }

  function handleOnboardingComplete(newProfile: UserProfile) {
    setSavedNickname(newProfile.nickname);
    setSavedCategory(newProfile.category);
    setProfile(newProfile);
    setView("main");
  }

  function handleSelectConcept(conceptId: string) {
    setActiveConceptId(conceptId);
    setView("practice");
  }

  function handleCompleteConcept(conceptId: string) {
    setCompletedConceptIds((prev) =>
      prev.includes(conceptId) ? prev : [...prev, conceptId]
    );
  }

  // 개념 문제에서 "모르겠어요"를 누르면: 메인으로 돌아가 고정 채팅창을 펼치고 해당 문제를 채워준다.
  function handleAskChatbot(question: string) {
    setChatOpenRequest({ id: Date.now(), question });
    setView("main");
  }

  function handleChangeTab(tab: MainTab) {
    setMainTab(tab);
  }

  function handleRegenerateNickname() {
    const nickname = generateNickname();
    setSavedNickname(nickname);
    setProfile((prev) => (prev ? { ...prev, nickname } : prev));
  }

  function handleLogout() {
    setProfile(null);
    setCompletedConceptIds([]);
    setStudySeconds(0);
    setIsStudying(false);
    setMainTab("home");
    setView("login");
  }

  return (
    <div className="flex min-h-screen flex-col items-center bg-lavender-wash py-6">
      {/* 상단: 디바이스 전환 컨트롤 */}
      <div className="mb-5 flex flex-col items-center gap-2">
        <h1 className="text-lg font-semibold tracking-[0.004em] text-midnight-ink">
          수학 풀이 챗봇 · 반응형 프리뷰
        </h1>
        <DeviceSwitch value={device} onChange={setDevice} />
      </div>

      {/* 디바이스 프리뷰 프레임 */}
      <div
        className="overflow-hidden rounded-[2rem] border-8 border-midnight-ink bg-paper transition-[width,height] duration-500 ease-in-out"
        style={{ width: activePreset.width, height: activePreset.height }}
      >
        {view === "login" && (
          <LoginScreen
            onLogin={() => loginWithMockProfile("email")}
            onSnsLogin={(provider) => loginWithMockProfile(provider)}
            onGoSignup={() => setView("onboarding")}
          />
        )}

        {view === "onboarding" && (
          <OnboardingFlow onComplete={handleOnboardingComplete} />
        )}

        {view === "levelCheck" && (
          <LevelCheckScreen
            nickname={savedNickname ?? "회원"}
            onComplete={handleLevelCheckComplete}
          />
        )}

        {view === "main" && profile && (
          <MainShell
            profile={profile}
            clearedConceptCount={completedConceptIds.length}
            totalConceptCount={CONCEPTS.length}
            studySeconds={studySeconds}
            isStudying={isStudying}
            onToggleStudyTimer={handleToggleStudyTimer}
            activeTab={mainTab}
            onChangeTab={handleChangeTab}
            chatOpenRequest={chatOpenRequest}
            onOpenConcepts={() => setView("concepts")}
            onRegenerateNickname={handleRegenerateNickname}
            onLogout={handleLogout}
          />
        )}

        {view === "concepts" && (
          <ConceptMapScreen
            completedConceptIds={completedConceptIds}
            onSelectConcept={handleSelectConcept}
            onBack={() => setView("main")}
            onOpenLeaderboard={() => setView("leaderboard")}
          />
        )}

        {view === "leaderboard" && profile && (
          <LeaderboardScreen
            profile={profile}
            clearedConceptCount={completedConceptIds.length}
            onBack={() => setView("concepts")}
          />
        )}

        {view === "practice" && activeConceptId && (
          <ConceptPracticeScreen
            conceptId={activeConceptId}
            onComplete={handleCompleteConcept}
            onAskChatbot={handleAskChatbot}
            onBack={() => setView("concepts")}
          />
        )}
      </div>

      <p className="mt-4 max-w-xs text-center text-xs text-slate">
        현재 {activePreset.label} 화면 ({activePreset.width}px) 기준으로
        미리보기 중입니다.
      </p>
    </div>
  );
}
