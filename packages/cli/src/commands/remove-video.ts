import { askYesNo } from "../lib/prompt.js";
import { readVideo, removeVideo } from "../lib/write.js";

export async function removeVideoCommand(slug?: string): Promise<void> {
  if (!slug) {
    console.error("使い方: portfolio remove-video <slug>");
    process.exit(1);
  }
  const cur = readVideo(slug);
  if (!cur) {
    console.error(`動画が見つかりません: ${slug}`);
    process.exit(1);
  }
  if (!(await askYesNo(`"${cur.title}" (${slug}) を削除しますか？`, false))) {
    console.log("中止しました。");
    return;
  }
  removeVideo(slug);
  console.log(`🗑  削除しました: ${slug}`);
}
