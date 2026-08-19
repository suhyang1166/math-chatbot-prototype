import { CONCEPTS, MOCK_LEADERBOARD } from "@/lib/constants";
import type { LeaderboardEntry, UserProfile } from "@/types";

interface LeaderboardScreenProps {
  profile: UserProfile;
  clearedConceptCount: number;
  onBack: () => void;
}

const RANK_MEDAL = ["🥇", "🥈", "🥉"];

export default function LeaderboardScreen({
  profile,
  clearedConceptCount,
  onBack,
}: LeaderboardScreenProps) {
  const totalConcepts = CONCEPTS.length;

  const currentUserEntry: LeaderboardEntry = {
    id: "me",
    nickname: `${profile.nickname} (나)`,
    clearedCount: clearedConceptCount,
    isCurrentUser: true,
  };

  const ranked = [...MOCK_LEADERBOARD, currentUserEntry].sort(
    (a, b) => b.clearedCount - a.clearedCount
  );

  const myRank = ranked.findIndex((e) => e.isCurrentUser) + 1;
  const myPercent = Math.round((clearedConceptCount / totalConcepts) * 100);

  return (
    <div className="flex h-full w-full flex-col bg-paper">
      <header className="shrink-0 border-b border-frost-border bg-paper px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label="개념 지도로"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-inputs text-midnight-ink hover:bg-lavender-wash"
          >
            ←
          </button>
          <p className="text-[15px] font-semibold leading-tight text-midnight-ink">
            개념 깨기 순위
          </p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        {/* 내 순위 요약 카드 */}
        <div className="rounded-cards bg-cobalt-surface p-4 text-paper">
          <p className="text-[13px] text-paper/80">내 순위</p>
          <div className="mt-1 flex items-end justify-between">
            <p className="text-[28px] font-bold leading-none">{myRank}위</p>
            <p className="text-[14px]">
              학습 진도 <span className="font-semibold">{myPercent}%</span>
            </p>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-tags bg-white/25">
            <div
              className="h-full rounded-tags bg-white transition-all duration-300"
              style={{ width: `${myPercent}%` }}
            />
          </div>
        </div>

        {/* 순위 리스트 */}
        <div className="mt-4 flex flex-col gap-2">
          {ranked.map((entry, idx) => {
            const rank = idx + 1;
            const percent = Math.round(
              (entry.clearedCount / totalConcepts) * 100
            );
            return (
              <div
                key={entry.id}
                className={`flex items-center gap-3 rounded-cards border px-3.5 py-3 ${
                  entry.isCurrentUser
                    ? "border-electric-blue bg-lavender-wash"
                    : "border-frost-border bg-paper"
                }`}
              >
                <span className="w-7 shrink-0 text-center text-[15px] font-semibold text-midnight-ink">
                  {RANK_MEDAL[idx] ?? rank}
                </span>
                <span className="flex-1">
                  <span className="block text-[14px] font-medium text-midnight-ink">
                    {entry.nickname}
                  </span>
                  <span className="block text-[12px] text-slate">
                    {entry.clearedCount} / {totalConcepts} 개념 · {percent}%
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
