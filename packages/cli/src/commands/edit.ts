import { ask, askChoice, askYesNo } from "../lib/prompt.js";
import { today } from "../lib/slug.js";
import type { DisplayMode, ProjectStatus } from "../lib/types.js";
import { readProject, writeProject } from "../lib/write.js";

export async function editCommand(slug?: string): Promise<void> {
  if (!slug) {
    console.error("使い方: portfolio edit <slug>");
    process.exit(1);
  }
  const cur = readProject(slug);
  if (!cur) {
    console.error(`作品が見つかりません: ${slug}`);
    process.exit(1);
  }

  console.log(`\n✏️  編集: ${slug}（Enterで現在値を維持）\n`);
  const title = await ask("タイトル", cur.title);
  const description = await ask("説明", cur.description);
  const category = await ask("カテゴリ", cur.category || "");
  const githubUrl = await ask("GitHub URL", cur.githubUrl || "");
  const liveUrl = await ask("ライブURL", cur.liveUrl || "");
  const techTags = (await ask("技術タグ（カンマ区切り）", cur.techTags.join(", ")))
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const displayMode = await askChoice<DisplayMode>("表示モード", ["live", "detail", "screenshot"], cur.displayMode);
  const featured = await askYesNo("注目作品にする？", cur.featured);
  const status = await askChoice<ProjectStatus>("公開ステータス", ["published", "draft"], cur.status);

  writeProject({
    ...cur,
    title,
    description,
    category: category || undefined,
    githubUrl: githubUrl || undefined,
    liveUrl: liveUrl || undefined,
    techTags,
    displayMode,
    featured,
    status,
    updatedAt: today(),
  });
  console.log(`\n✅ 更新しました: ${slug}\n`);
}
