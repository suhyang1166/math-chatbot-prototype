import { CONCEPTS } from "@/lib/constants";
import type { ConceptStatus } from "@/types";

interface ConceptMapScreenProps {
  completedConceptIds: string[];
  onSelectConcept: (conceptId: string) => void;
  onBack: () => void;
  onOpenLeaderboard: () => void;
}

function getStatus(
  order: number,
  conceptId: string,
  completedConceptIds: string[]
): ConceptStatus {
  if (completedConceptIds.includes(conceptId)) return "completed";
  const prev = CONCEPTS.find((c) => c.order === order - 1);
  if (!prev || completedConceptIds.includes(prev.id)) return "available";
  return "locked";
}

const NODE_STYLE: Record<ConceptStatus, string> = {
  completed: "bg-cobalt-surface border-cobalt-surface text-paper",
  available: "bg-paper border-cobalt-surface text-cobalt-surface",
  locked: "bg-lavender-wash border-frost-border text-mist",
};

// 노드 좌표(0~100 기준 x, px 기준 y)를 미리 계산해 SVG 길과 원 위치를 같은 값으로 맞춘다.
const ROW_HEIGHT = 176;
const TOP_PADDING = 64;
const LEFT_X = 22;
const RIGHT_X = 78;

function getNodeCenter(index: number) {
  return {
    x: index % 2 === 1 ? RIGHT_X : LEFT_X,
    y: TOP_PADDING + index * ROW_HEIGHT,
  };
}

function buildRoadPath() {
  const points = CONCEPTS.map((_, idx) => getNodeCenter(idx));
  return points
    .map((p, idx) => {
      if (idx === 0) return `M ${p.x} ${p.y}`;
      const prev = points[idx - 1];
      const midY = (prev.y + p.y) / 2;
      return `C ${prev.x} ${midY}, ${p.x} ${midY}, ${p.x} ${p.y}`;
    })
    .join(" ");
}

export default function ConceptMapScreen({
  completedConceptIds,
  onSelectConcept,
  onBack,
  onOpenLeaderboard,
}: ConceptMapScreenProps) {
  const clearedCount = completedConceptIds.length;
  const totalHeight = TOP_PADDING * 2 + ROW_HEIGHT * (CONCEPTS.length - 1);
  const roadPath = buildRoadPath();

  return (
    <div className="flex h-full w-full flex-col bg-paper">
      <header className="shrink-0 border-b border-frost-border bg-paper px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label="홈으로"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-inputs text-midnight-ink hover:bg-lavender-wash"
          >
            ←
          </button>
          <div>
            <p className="text-[15px] font-semibold leading-tight text-midnight-ink">
              개념 깨기
            </p>
            <p className="text-xs leading-tight text-slate">
              {clearedCount} / {CONCEPTS.length} 개념 클리어
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenLeaderboard}
            className="ml-auto flex items-center gap-1 rounded-tags bg-lavender-wash px-3 py-1.5 text-[12.5px] font-medium text-midnight-ink"
          >
            🏆 순위
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto py-8">
        <div
          className="relative mx-auto w-full max-w-[420px]"
          style={{ height: totalHeight }}
        >
          {/* 개념을 잇는 길 */}
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox={`0 0 100 ${totalHeight}`}
            preserveAspectRatio="none"
          >
            {/* 길 바탕 */}
            <path
              d={roadPath}
              fill="none"
              stroke="#e1e9f0"
              strokeWidth={11}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            {/* 길 위 점선 중앙선 */}
            <path
              d={roadPath}
              fill="none"
              stroke="#b1bbcd"
              strokeWidth={2}
              strokeDasharray="1 7"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {CONCEPTS.map((concept, idx) => {
            const status = getStatus(
              concept.order,
              concept.id,
              completedConceptIds
            );
            const { x, y } = getNodeCenter(idx);

            return (
              <button
                key={concept.id}
                type="button"
                disabled={status === "locked"}
                onClick={() => onSelectConcept(concept.id)}
                className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 disabled:cursor-not-allowed"
                style={{ left: `${x}%`, top: y }}
              >
                <span
                  className={`flex h-16 w-16 items-center justify-center rounded-full border-2 text-2xl shadow-[0_2px_0_0_rgba(9,17,53,0.08)] ${NODE_STYLE[status]}`}
                >
                  {status === "completed"
                    ? "✓"
                    : status === "locked"
                    ? "🔒"
                    : concept.icon}
                </span>
                <span
                  className={`whitespace-nowrap text-[13px] font-medium ${
                    status === "locked" ? "text-mist" : "text-midnight-ink"
                  }`}
                >
                  {concept.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
