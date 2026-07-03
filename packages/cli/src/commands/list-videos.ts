import { listVideos } from "../lib/write.js";

export function listVideosCommand(): void {
  const videos = listVideos().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  if (videos.length === 0) {
    console.log("登録された動画がありません。");
    return;
  }
  console.log(`\n登録動画: ${videos.length}件\n`);
  console.log("  注目 状態  PF      slug                 タイトル");
  console.log("  ".padEnd(60, "─"));
  for (const v of videos) {
    const star = v.featured ? "★" : " ";
    const state = v.status === "draft" ? "下書き" : "公開　";
    console.log(`   ${star}   ${state}  ${v.platform.padEnd(6)}  ${v.slug.padEnd(20)} ${v.title}`);
  }
  console.log("");
}
