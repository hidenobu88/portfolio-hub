import Link from "next/link";
import type { LiveState, Project } from "@/lib/types";
import { StatusBadge } from "./StatusBadge";
import { TechTag } from "./TechTag";

const GRADIENTS = [
  "from-indigo-500 to-cyan-400",
  "from-fuchsia-500 to-rose-400",
  "from-emerald-500 to-teal-400",
  "from-amber-500 to-orange-400",
  "from-violet-500 to-fuchsia-400",
];

// slug から安定した色を選ぶ（スクショが無い時のプレースホルダ用）
function gradientFor(slug: string): string {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return GRADIENTS[h % GRADIENTS.length];
}

export function ProjectCard({ project, state }: { project: Project; state?: LiveState }) {
  const canLive = project.displayMode === "live" && !!project.liveUrl;
  const needsWarn = canLive && (state === "sleeping" || state === "down");
  const detailHref = `/projects/${project.slug}`;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm shadow-card transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06] hover:shadow-cardHover">
      {project.featured && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 px-2 py-0.5 text-xs font-bold text-slate-900 shadow">
          ★ 注目
        </span>
      )}

      <Link href={detailHref} className="block">
        <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
          {project.screenshot ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.screenshot}
              alt={project.title}
              className="h-full w-full object-cover opacity-90 transition duration-300 group-hover:scale-105 group-hover:opacity-100"
            />
          ) : (
            <div
              className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${gradientFor(
                project.slug,
              )}`}
            >
              <span className="text-5xl font-black text-white/90">{project.title.slice(0, 1)}</span>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-center gap-2">
          {project.category && (
            <span className="text-xs font-semibold text-indigo-300">{project.category}</span>
          )}
          <span className="ml-auto">
            <StatusBadge state={state} />
          </span>
        </div>

        <Link href={detailHref}>
          <h3 className="text-base font-bold text-white transition group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-indigo-300 group-hover:to-fuchsia-300 group-hover:bg-clip-text">
            {project.title}
          </h3>
        </Link>
        <p className="mt-1 line-clamp-2 text-sm text-slate-400">{project.description}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.techTags.slice(0, 4).map((t) => (
            <TechTag key={t} label={t} />
          ))}
        </div>

        <div className="mt-auto flex items-center gap-3 pt-4">
          {canLive ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-3 py-1.5 text-sm font-semibold text-white shadow-glow transition hover:opacity-90"
            >
              ライブを開く ↗
            </a>
          ) : (
            <Link
              href={detailHref}
              className="glass inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-200 transition hover:border-white/20 hover:bg-white/10"
            >
              詳細を見る
            </Link>
          )}
          {canLive && (
            <Link href={detailHref} className="text-sm font-medium text-slate-500 transition hover:text-slate-300">
              詳細
            </Link>
          )}
        </div>

        {needsWarn && (
          <p className="mt-2 text-xs text-amber-400">
            スリープ中のため起動に数十秒かかる場合があります
          </p>
        )}
      </div>
    </div>
  );
}
