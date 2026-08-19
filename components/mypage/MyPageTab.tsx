import {
  CATEGORY_OPTIONS,
  LEVEL_OPTIONS,
  MOCK_PAST_STUDY_SECONDS,
  MOCK_STUDY_LEADERBOARD,
} from "@/lib/constants";
import { formatStudyTime } from "@/lib/time";
import type { UserProfile } from "@/types";

interface MyPageTabProps {
  profile: UserProfile;
  clearedConceptCount: number;
  totalConceptCount: number;
  studySeconds: number;
  onRegenerateNickname: () => void;
  onLogout: () => void;
}

export default function MyPageTab({
  profile,
  clearedConceptCount,
  totalConceptCount,
  studySeconds,
  onRegenerateNickname,
  onLogout,
}: MyPageTabProps) {
  const categoryLabel =
    CATEGORY_OPTIONS.find((c) => c.id === profile.category)?.label ??
    profile.category;
  const categoryIcon =
    CATEGORY_OPTIONS.find((c) => c.id === profile.category)?.icon ?? "🙂";
  const levelLabel =
    LEVEL_OPTIONS.find((l) => l.id === profile.level)?.label ?? profile.level;

  // 누적 공부시간 = 오늘 타이머로 쌓은 시간 + 과거 기록(목데이터)
  const accumulatedSeconds = studySeconds + MOCK_PAST_STUDY_SECONDS;
  const myMinutes = Math.floor(accumulatedSeconds / 60);
  const studyRanking = [
    ...MOCK_STUDY_LEADERBOARD,
    { id: "me", nickname: profile.nickname, minutes: myMinutes, isCurrentUser: true },
  ].sort((a, b) => b.minutes - a.minutes);
  const myRank = studyRanking.findIndex((e) => e.isCurrentUser) + 1;

  return (
    <div className="flex h-full w-full flex-col bg-lavender-wash">
      <header className="shrink-0 border-b border-frost-border bg-paper px-4 py-3">
        <p className="text-[16px] font-semibold text-midnight-ink">
          마이페이지
        </p>
      </header>

      <div className="flex-1 space-y-5 overflow-y-auto px-4 py-4">
        {/* 프로필 카드 */}
        <section className="rounded-cards border border-frost-border bg-paper p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-lavender-wash text-2xl">
              {categoryIcon}
            </span>
            <div className="flex-1">
              <p className="text-[16px] font-semibold text-midnight-ink">
                {profile.nickname}
              </p>
              <p className="text-[12.5px] text-slate">
                {categoryLabel} · {levelLabel} 수준
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onRegenerateNickname}
            className="mt-3 w-full rounded-buttons border border-frost-border px-3 py-2 text-[13px] font-medium text-midnight-ink hover:bg-lavender-wash"
          >
            🔄 닉네임 다시 생성
          </button>
        </section>

        {/* 학습 현황 */}
        <section className="grid grid-cols-2 gap-3">
          <div className="rounded-cards border border-frost-border bg-paper p-4 text-center">
            <p className="text-[20px] font-bold text-electric-blue">
              {clearedConceptCount}
              <span className="text-[13px] text-slate">
                {" "}
                / {totalConceptCount}
              </span>
            </p>
            <p className="mt-1 text-[12px] text-slate">개념 클리어</p>
          </div>
          <div className="rounded-cards border border-frost-border bg-paper p-4 text-center">
            <p className="text-[20px] font-bold text-electric-blue">
              {formatStudyTime(studySeconds)}
            </p>
            <p className="mt-1 text-[12px] text-slate">오늘의 공부시간</p>
          </div>
          <div className="rounded-cards border border-frost-border bg-paper p-4 text-center">
            <p className="text-[20px] font-bold text-electric-blue">
              {formatStudyTime(accumulatedSeconds)}
            </p>
            <p className="mt-1 text-[12px] text-slate">누적 공부시간</p>
          </div>
          <div className="rounded-cards border border-frost-border bg-paper p-4 text-center">
            <p className="text-[20px] font-bold text-electric-blue">
              {myRank}
              <span className="text-[13px] text-slate">위</span>
            </p>
            <p className="mt-1 text-[12px] text-slate">공부시간 순위</p>
          </div>
          <div className="col-span-2 rounded-cards border border-frost-border bg-paper p-4 text-center">
            <p className="text-[20px] font-bold text-electric-blue">1</p>
            <p className="mt-1 text-[12px] text-slate">참여 스터디 그룹</p>
          </div>
        </section>

        {/* 설정 목록 */}
        <section className="overflow-hidden rounded-cards border border-frost-border bg-paper">
          <button
            type="button"
            className="flex w-full items-center justify-between border-b border-frost-border px-4 py-3 text-left text-[14px] text-midnight-ink"
          >
            학습 카테고리 변경
            <span className="text-slate">→</span>
          </button>
          <button
            type="button"
            className="flex w-full items-center justify-between px-4 py-3 text-left text-[14px] text-midnight-ink"
          >
            학습 수준 재설정
            <span className="text-slate">→</span>
          </button>
        </section>

        <button
          type="button"
          onClick={onLogout}
          className="w-full rounded-buttons border border-frost-border px-4 py-2.5 text-[14px] font-medium text-slate hover:bg-paper"
        >
          로그아웃
        </button>
      </div>
    </div>
  );
}
