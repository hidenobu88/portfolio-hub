import type { Video } from "@/lib/types";
import { isLocalVideoFile } from "@/lib/embed";
import { TechTag } from "./TechTag";

const PLATFORM_STYLE: Record<Video["platform"], string> = {
  UEFN: "bg-violet-500/90 text-white",
  YouTube: "bg-rose-500/90 text-white",
  TikTok: "bg-slate-950/90 text-white",
  その他: "bg-slate-700/90 text-white",
};

// 縦長のショート動画にも横長の通常動画にも対応できるよう、
// ローカル取り込みの動画ファイルは <video> で直接再生、YouTube等はiframe埋め込み、
// それ以外（TikTok等）はサムネイル+外部リンクにフォールバックする。
export function VideoCard({ video }: { video: Video }) {
  const isLocal = isLocalVideoFile(video.videoUrl);

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm shadow-card transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06] hover:shadow-cardHover">
      <div className="relative">
        {video.featured && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 px-2 py-0.5 text-xs font-bold text-slate-900 shadow">
            ★ 注目
          </span>
        )}
        <span
          className={`absolute right-3 top-3 z-10 rounded-full px-2 py-0.5 text-xs font-bold shadow backdrop-blur-sm ${PLATFORM_STYLE[video.platform]}`}
        >
          {video.platform}
        </span>

        {isLocal ? (
          <div className="aspect-[9/16] w-full bg-black">
            {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
            <video
              src={video.videoUrl}
              poster={video.thumbnail}
              controls
              playsInline
              preload="metadata"
              className="h-full w-full object-contain"
            />
          </div>
        ) : video.embedUrl ? (
          <div className="aspect-[9/16] w-full bg-black">
            <iframe
              src={video.embedUrl}
              title={video.title}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
        ) : (
          <a href={video.videoUrl} target="_blank" rel="noopener noreferrer" className="block">
            <div className="relative aspect-[9/16] w-full overflow-hidden bg-slate-950">
              {video.thumbnail ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="h-full w-full object-cover opacity-90 transition duration-300 group-hover:scale-105 group-hover:opacity-100"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950">
                  <span className="text-4xl">▶</span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition group-hover:opacity-100">
                <span className="rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-white shadow-glow">
                  動画を見る ↗
                </span>
              </div>
            </div>
          </a>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base font-bold text-white">{video.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-slate-400">{video.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {video.tags.map((t) => (
            <TechTag key={t} label={t} />
          ))}
        </div>
        <a
          href={video.videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex w-fit items-center gap-1 text-sm font-semibold text-indigo-300 transition hover:text-indigo-200"
        >
          元の動画を開く ↗
        </a>
      </div>
    </div>
  );
}
