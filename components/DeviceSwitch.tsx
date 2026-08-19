import { DEVICE_PRESETS } from "@/lib/constants";
import type { DeviceType } from "@/types";

interface DeviceSwitchProps {
  value: DeviceType;
  onChange: (device: DeviceType) => void;
}

export default function DeviceSwitch({ value, onChange }: DeviceSwitchProps) {
  return (
    <div className="inline-flex rounded-tags border border-frost-border bg-paper p-1">
      {DEVICE_PRESETS.map((preset) => {
        const active = preset.id === value;
        return (
          <button
            key={preset.id}
            type="button"
            onClick={() => onChange(preset.id)}
            className={`rounded-tags px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
              active
                ? "bg-cobalt-surface text-paper"
                : "text-slate hover:text-midnight-ink"
            }`}
            aria-pressed={active}
          >
            {preset.label}
          </button>
        );
      })}
    </div>
  );
}
