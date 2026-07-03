"use client";

export function SearchBox({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="relative w-full sm:max-w-xs">
      <svg
        viewBox="0 0 20 20"
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 fill-slate-500"
        aria-hidden
      >
        <path d="M9 3.5a5.5 5.5 0 013.98 9.3l3.36 3.36a1 1 0 01-1.42 1.42l-3.36-3.36A5.5 5.5 0 119 3.5zm0 2a3.5 3.5 0 100 7 3.5 3.5 0 000-7z" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="作品を検索…"
        className="glass w-full rounded-xl px-4 py-2 pl-9 text-sm text-slate-200 placeholder:text-slate-500 outline-none transition focus:border-indigo-400/50 focus:ring-2 focus:ring-indigo-400/20"
      />
    </div>
  );
}
