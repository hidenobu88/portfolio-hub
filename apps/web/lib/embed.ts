// 動画の視聴用URL（共有URL）から、iframe埋め込み可能なURLを推定する。
// 対応できない形式（TikTok等）は undefined を返し、呼び出し側はサムネイル+外部リンクにフォールバックする。
export function toEmbedUrl(url: string): string | undefined {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "");

    // YouTube 通常動画 / ショート
    if (host === "youtube.com" || host === "m.youtube.com") {
      const shortsMatch = u.pathname.match(/^\/shorts\/([^/?]+)/);
      if (shortsMatch) return `https://www.youtube.com/embed/${shortsMatch[1]}`;
      const id = u.searchParams.get("v");
      if (id) return `https://www.youtube.com/embed/${id}`;
    }
    if (host === "youtu.be") {
      const id = u.pathname.replace("/", "");
      if (id) return `https://www.youtube.com/embed/${id}`;
    }

    return undefined;
  } catch {
    return undefined;
  }
}

// ローカルに取り込んだ動画ファイル（apps/web/public/videos/ 配下）かどうかを判定する。
// true の場合、VideoCard は <video> タグで直接再生する。
export function isLocalVideoFile(videoUrl: string): boolean {
  return /^\/videos\/.+\.(mp4|webm|mov|m4v)$/i.test(videoUrl);
}
