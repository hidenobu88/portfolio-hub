"use client";

export function TechFilter({
  tags,
  selected,
  onToggle,
  onClear,
}: {
  tags: string[];
  selected: string[];
  onToggle: (tag: string) => void;
  onClear: () => void;
}) {
  const base = "rounded-full px-3 py-1 text-sm font-medium transition border";
  const active = "border-transparent bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white shadow-glow";
  const inactive = "border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:bg-white/10";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={onClear}
        className={`${base} ${selected.length === 0 ? active : inactive}`}
      >
        すべて
      </button>
      {tags.map((t) => (
        <button
          key={t}
          type="button"
          onClick={() => onToggle(t)}
          className={`${base} ${selected.includes(t) ? active : inactive}`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
