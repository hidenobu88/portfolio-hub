import type { Profile } from "@/lib/types";

// トップの自己紹介ヒーロー（名前・肩書き・自己紹介・スキル・連絡導線）
export function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="relative overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 py-20 sm:py-28">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-indigo-300">
          <span className="h-1.5 w-1.5 animate-pulse-slow rounded-full bg-emerald-400" />
          PORTFOLIO
        </p>
        <h1 className="text-gradient text-5xl font-black tracking-tight sm:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-4 text-lg font-medium text-slate-300 sm:text-xl">{profile.title}</p>
        <p className="mt-5 max-w-2xl leading-relaxed text-slate-400">{profile.bio}</p>

        <div className="mt-7 flex flex-wrap gap-2">
          {profile.skills.map((s) => (
            <span
              key={s}
              className="glass rounded-full px-3 py-1 text-sm font-medium text-slate-300 transition hover:border-white/20 hover:text-white"
            >
              {s}
            </span>
          ))}
        </div>

        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-strong inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/10"
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4 fill-current" aria-hidden>
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
            GitHub
          </a>
          <a
            href={`mailto:${profile.contact.email}`}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-4 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:opacity-90"
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4 fill-current" aria-hidden>
              <path d="M2.5 5A1.5 1.5 0 014 3.5h12A1.5 1.5 0 0117.5 5v10A1.5 1.5 0 0116 16.5H4A1.5 1.5 0 012.5 15V5zm2.2.5L10 9.6 15.3 5.5H4.7zM16 7.1l-5.4 4.2a1 1 0 01-1.2 0L4 7.1V15h12V7.1z" />
            </svg>
            メールで連絡
          </a>
          {profile.contact.formUrl && (
            <a
              href={profile.contact.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-white/20 hover:text-white"
            >
              問い合わせフォーム
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
