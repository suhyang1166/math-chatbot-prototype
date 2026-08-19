import { LEVEL_OPTIONS } from "@/lib/constants";
import type { StudyGroup } from "@/types";

interface StudyGroupCardProps {
  group: StudyGroup;
  fullWidth?: boolean;
}

export default function StudyGroupCard({
  group,
  fullWidth,
}: StudyGroupCardProps) {
  const levelLabel =
    LEVEL_OPTIONS.find((l) => l.id === group.level)?.label ?? group.level;

  return (
    <div
      className={`rounded-cards border border-frost-border bg-paper p-3.5 ${
        fullWidth ? "w-full" : "w-[220px] shrink-0"
      }`}
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="rounded-tags bg-lavender-wash px-2 py-0.5 text-[11px] font-medium text-midnight-ink">
          {group.tag}
        </span>
        <span className="text-[11px] text-slate">{levelLabel}</span>
      </div>
      <p className="text-[14.5px] font-semibold leading-snug text-midnight-ink">
        {group.name}
      </p>
      <p className="mt-0.5 text-[12.5px] text-slate">{group.subject}</p>
      <p className="mt-2 text-[12px] text-slate">{group.schedule}</p>
      <div className="mt-3 flex flex-col gap-2">
        <span className="text-[12px] text-slate">
          👥 {group.memberCount}명 참여 중
        </span>
        <button
          type="button"
          className="w-full rounded-buttons bg-cobalt-surface px-3 py-1.5 text-[12.5px] font-medium text-paper"
        >
          참여하기
        </button>
      </div>
    </div>
  );
}
