import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProjectBySlug, getPublishedProjects } from "@/lib/data";
import { getStatusMap } from "@/lib/status";
import { StatusBadge } from "@/components/StatusBadge";
import { TechTag } from "@/components/TechTag";

export function generateStaticParams() {
  return getPublishedProjects().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProjectBySlug(params.slug);
  return { title: p ? `${p.title} | Portfolio Hub` : "Portfolio Hub" };
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);
  if (!project || project.status !== "published") notFound();

  const state = getStatusMap()[project.slug]?.state;
  const warn = !!project.liveUrl && (state === "sleeping" || state === "down");

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm font-medium text-slate-400 transition hover:text-white"
      >
        ← 一覧に戻る
      </Link>

      <div className="mt-6 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-sm shadow-card">
        {project.screenshot ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.screenshot}
            alt={project.title}
            className="aspect-video w-full object-cover"
          />
        ) : (
          <div className="flex aspect-video w-full items-center justify-center bg-gradient-to-br from-indigo-500 to-fuchsia-500">
            <span className="text-7xl font-black text-white/90">{project.title.slice(0, 1)}</span>
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            {project.category && (
              <span className="text-sm font-semibold text-indigo-300">{project.category}</span>
            )}
            <StatusBadge state={state} />
          </div>

          <h1 className="mt-2 text-3xl font-black text-white">{project.title}</h1>
          <p className="mt-4 leading-relaxed text-slate-400">{project.description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.techTags.map((t) => (
              <TechTag key={t} label={t} />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:opacity-90"
              >
                ライブを開く ↗
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-strong inline-flex items-center gap-1 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/10"
              >
                GitHub ↗
              </a>
            )}
          </div>

          {warn && (
            <p className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/10 px-4 py-3 text-sm text-amber-300">
              このアプリは無料枠のためスリープしている場合があります。起動に数十秒かかることがあります。
            </p>
          )}

          <p className="mt-8 text-xs text-slate-500">
            作成日: {project.createdAt} / 更新日: {project.updatedAt}
          </p>
        </div>
      </div>
    </main>
  );
}
