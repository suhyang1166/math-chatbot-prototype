import type { MainTab } from "@/types";

interface TabBarProps {
  active: MainTab;
  onChange: (tab: MainTab) => void;
}

const TABS: { id: MainTab; label: string; icon: string }[] = [
  { id: "home", label: "홈", icon: "🏠" },
  { id: "groups", label: "스터디그룹", icon: "👥" },
  { id: "community", label: "커뮤니티", icon: "💬" },
  { id: "mypage", label: "마이페이지", icon: "🙂" },
];

export default function TabBar({ active, onChange }: TabBarProps) {
  return (
    <nav className="grid shrink-0 grid-cols-4 border-t border-frost-border bg-paper px-1 py-1.5">
      {TABS.map((tab) => {
        const isActive = tab.id === active;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className="flex flex-col items-center gap-0.5 rounded-inputs py-1.5"
            aria-current={isActive}
          >
            <span
              className={`text-lg ${isActive ? "" : "opacity-50"}`}
              aria-hidden
            >
              {tab.icon}
            </span>
            <span
              className={`whitespace-nowrap text-[10.5px] font-medium ${
                isActive ? "text-cobalt-surface" : "text-slate"
              }`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
