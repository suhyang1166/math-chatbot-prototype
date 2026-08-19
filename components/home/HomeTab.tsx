import { MOCK_COMMUNITY_POSTS, MOCK_STUDY_GROUPS } from "@/lib/constants";
import { formatStudyTime } from "@/lib/time";
import type { UserProfile } from "@/types";
import StudyGroupCard from "./StudyGroupCard";
import CommunityPostCard from "./CommunityPostCard";

interface HomeTabProps {
  profile: UserProfile;
  clearedConceptCount: number;
  totalConceptCount: number;
  studySeconds: number;
  isStudying: boolean;
  onToggleStudyTimer: () => void;
  onOpenConcepts: () => void;
  onGoGroups: () => void;
  onGoCommunity: () => void;
}

export default function HomeTab({
  profile,
  clearedConceptCount,
  totalConceptCount,
  studySeconds,
  isStudying,
  onToggleStudyTimer,
  onOpenConcepts,
  onGoGroups,
  onGoCommunity,
}: HomeTabProps) {
  return (
    <div className="flex h-full w-full flex-col bg-lavender-wash">
      {/* 헤더 */}
      <header className="shrink-0 border-b border-frost-border bg-paper px-4 py-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[13px] text-slate">안녕하세요,</p>
            <p className="text-[16px] font-semibold text-midnight-ink">
              {profile.nickname}님 👋
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleStudyTimer}
            className={`flex items-center gap-2 rounded-tags px-3 py-1.5 ${
              isStudying ? "bg-cobalt-surface" : "bg-lavender-wash"
            }`}
          >
            <span className="text-right">
              <span
                className={`block text-[10.5px] ${
                  isStudying ? "text-paper/80" : "text-slate"
                }`}
              >
                오늘의 공부시간
              </span>
              <span
                className={`block text-[13px] font-semibold ${
                  isStudying ? "text-paper" : "text-cobalt-surface"
                }`}
              >
                {formatStudyTime(studySeconds)}
              </span>
            </span>
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] ${
                isStudying
                  ? "bg-white/20 text-paper"
                  : "bg-cobalt-surface text-paper"
              }`}
            >
              {isStudying ? "⏸" : "▶"}
            </span>
          </button>
        </div>
      </header>

      <div className="flex-1 space-y-6 overflow-y-auto px-4 py-4">
        {/* 개념 깨기 */}
        <section>
          <button
            type="button"
            onClick={onOpenConcepts}
            className="flex w-full items-center gap-5 rounded-cards border border-frost-border bg-paper p-7 text-left"
          >
            <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-cards bg-lavender-wash text-4xl">
              🧩
            </span>
            <span className="flex-1">
              <span className="block text-[22px] font-bold leading-tight text-midnight-ink">
                오늘의 개념 깨기
              </span>
              <span className="mt-1 block text-[15px] text-slate">
                {clearedConceptCount} / {totalConceptCount} 개념 클리어 · 게임처럼 풀어보세요
              </span>
            </span>
            <span className="text-2xl text-electric-blue">→</span>
          </button>
        </section>

        {/* 스터디 그룹 */}
        <section>
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-[15px] font-semibold text-midnight-ink">
              온라인 스터디 그룹
            </h2>
            <button
              type="button"
              onClick={onGoGroups}
              className="text-[12px] text-slate hover:text-electric-blue"
            >
              더보기 →
            </button>
          </div>
          <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-1">
            {MOCK_STUDY_GROUPS.map((group) => (
              <StudyGroupCard key={group.id} group={group} />
            ))}
          </div>
        </section>

        {/* 커뮤니티 */}
        <section>
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-[15px] font-semibold text-midnight-ink">
              커뮤니티
            </h2>
            <button
              type="button"
              onClick={onGoCommunity}
              className="text-[12px] text-slate hover:text-electric-blue"
            >
              더보기 →
            </button>
          </div>
          <div className="flex flex-col gap-2.5">
            {MOCK_COMMUNITY_POSTS.slice(0, 3).map((post) => (
              <CommunityPostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
