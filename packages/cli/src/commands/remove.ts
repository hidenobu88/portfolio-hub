import { askYesNo } from "../lib/prompt.js";
import { readProject, removeProject } from "../lib/write.js";

export async function removeCommand(slug?: string): Promise<void> {
  if (!slug) {
    console.error("使い方: portfolio remove <slug>");
    process.exit(1);
  }
  const cur = readProject(slug);
  if (!cur) {
    console.error(`作品が見つかりません: ${slug}`);
    process.exit(1);
  }
  if (!(await askYesNo(`"${cur.title}" (${slug}) を削除しますか？`, false))) {
    console.log("中止しました。");
    return;
  }
  removeProject(slug);
  console.log(`🗑  削除しました: ${slug}（スクショ画像が残っている場合は手動で削除してください）`);
}
