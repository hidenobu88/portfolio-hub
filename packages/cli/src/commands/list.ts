import { listProjects } from "../lib/write.js";

export function listCommand(): void {
  const projects = listProjects().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  if (projects.length === 0) {
    console.log("登録された作品がありません。");
    return;
  }
  console.log(`\n登録作品: ${projects.length}件\n`);
  console.log("  注目 状態  ライブ slug                 タイトル");
  console.log("  ".padEnd(60, "─"));
  for (const p of projects) {
    const star = p.featured ? "★" : " ";
    const state = p.status === "draft" ? "下書き" : "公開　";
    const live = p.liveUrl ? "🔗" : "－";
    console.log(`   ${star}   ${state}  ${live}   ${p.slug.padEnd(20)} ${p.title}`);
  }
  console.log("");
}
