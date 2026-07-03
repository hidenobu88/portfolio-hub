import type { Video } from "@/lib/types";
import { VideoCard } from "./VideoCard";

// 動画ポートフォリオ（UEFN制作物・ショート動画など）のセクション
export function VideoGallery({ videos }: { videos: Video[] }) {
  if (videos.length === 0) return null;

  return (
    <section className="mt-16">
      <div className="mb-6 flex items-center gap-2">
        <h2 className="text-2xl font-bold text-white">🎬 動画ポートフォリオ</h2>
        <span className="text-base font-normal text-slate-500">({videos.length})</span>
      </div>
      <p className="mb-6 text-sm text-slate-400">UEFN（Fortniteクリエイティブ）などで制作したショート動画をまとめています。</p>

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {videos.map((v) => (
          <div key={v.slug} className="animate-fade-in">
            <VideoCard video={v} />
          </div>
        ))}
      </div>
    </section>
  );
}
