import type { LiveState } from "@/lib/types";

const MAP: Record<LiveState, { label: string; cls: string; dot: string }> = {
  up: {
    label: "稼働中",
    cls: "bg-emerald-400/10 text-emerald-300 ring-emerald-400/30",
    dot: "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]",
  },
  sleeping: {
    label: "スリープ",
    cls: "bg-amber-400/10 text-amber-300 ring-amber-400/30",
    dot: "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]",
  },
  down: {
    label: "停止",
    cls: "bg-rose-400/10 text-rose-300 ring-rose-400/30",
    dot: "bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.8)]",
  },
};

// ライブリンクの死活バッジ。状態が無い（liveURLなし等）場合は何も描画しない
export function StatusBadge({ state }: { state?: LiveState }) {
  if (!state) return null;
  const s = MAP[state];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset backdrop-blur-sm ${s.cls}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}
