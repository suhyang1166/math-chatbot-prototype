import { MOCK_STUDY_GROUPS } from "@/lib/constants";
import StudyGroupCard from "./StudyGroupCard";

export default function StudyGroupsTab() {
  return (
    <div className="flex h-full w-full flex-col bg-lavender-wash">
      <header className="shrink-0 border-b border-frost-border bg-paper px-4 py-3">
        <p className="text-[16px] font-semibold text-midnight-ink">
          온라인 스터디 그룹
        </p>
        <p className="text-xs text-slate">
          함께 공부할 그룹에 참여해보세요 · {MOCK_STUDY_GROUPS.length}개 운영 중
        </p>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {MOCK_STUDY_GROUPS.map((group) => (
            <div key={group.id} className="w-full">
              <StudyGroupCard group={group} fullWidth />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
