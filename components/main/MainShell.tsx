"use client";

import TabBar from "@/components/layout/TabBar";
import HomeTab from "@/components/home/HomeTab";
import StudyGroupsTab from "@/components/home/StudyGroupsTab";
import CommunityTab from "@/components/home/CommunityTab";
import ChatDock from "@/components/chat/ChatDock";
import MyPageTab from "@/components/mypage/MyPageTab";
import type { MainTab, UserProfile } from "@/types";

interface MainShellProps {
  profile: UserProfile;
  clearedConceptCount: number;
  totalConceptCount: number;
  studySeconds: number;
  isStudying: boolean;
  onToggleStudyTimer: () => void;
  activeTab: MainTab;
  onChangeTab: (tab: MainTab) => void;
  chatOpenRequest?: { id: number; question?: string };
  onOpenConcepts: () => void;
  onRegenerateNickname: () => void;
  onLogout: () => void;
}

export default function MainShell({
  profile,
  clearedConceptCount,
  totalConceptCount,
  studySeconds,
  isStudying,
  onToggleStudyTimer,
  activeTab,
  onChangeTab,
  chatOpenRequest,
  onOpenConcepts,
  onRegenerateNickname,
  onLogout,
}: MainShellProps) {
  return (
    <div className="relative flex h-full w-full flex-col">
      <div className="flex-1 overflow-hidden">
        {activeTab === "home" && (
          <HomeTab
            profile={profile}
            clearedConceptCount={clearedConceptCount}
            totalConceptCount={totalConceptCount}
            studySeconds={studySeconds}
            isStudying={isStudying}
            onToggleStudyTimer={onToggleStudyTimer}
            onOpenConcepts={onOpenConcepts}
            onGoGroups={() => onChangeTab("groups")}
            onGoCommunity={() => onChangeTab("community")}
          />
        )}
        {activeTab === "groups" && <StudyGroupsTab />}
        {activeTab === "community" && <CommunityTab />}
        {activeTab === "mypage" && (
          <MyPageTab
            profile={profile}
            clearedConceptCount={clearedConceptCount}
            totalConceptCount={totalConceptCount}
            studySeconds={studySeconds}
            onRegenerateNickname={onRegenerateNickname}
            onLogout={onLogout}
          />
        )}
      </div>

      {/* 챗봇: 탭바 바로 위에 고정된 입력창. 질문을 보내면 전체 화면 대화로 전환된다. */}
      <ChatDock profile={profile} openRequest={chatOpenRequest} />

      <TabBar active={activeTab} onChange={onChangeTab} />
    </div>
  );
}
