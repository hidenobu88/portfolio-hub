import fs from "node:fs";
import path from "node:path";
import { detectTechTags } from "../lib/detect.js";
import { readPackageJson, readReadme } from "../lib/extract.js";
import { commitAndPush, getGitHubUrl, isGitRepo } from "../lib/git.js";
import { SCREENSHOTS_DIR, SCREENSHOTS_PUBLIC } from "../lib/paths.js";
import { ask, askChoice, askYesNo } from "../lib/prompt.js";
import { captureScreenshot } from "../lib/screenshot.js";
import { slugify, today } from "../lib/slug.js";
import type { DisplayMode, ProjectData, ProjectStatus } from "../lib/types.js";
import { projectExists, writeProject } from "../lib/write.js";

export async function addCommand(folderArg?: string): Promise<void> {
  if (!folderArg) {
    console.error("使い方: portfolio add <folder>");
    process.exit(1);
  }
  const folder = path.resolve(folderArg);
  if (!fs.existsSync(folder) || !fs.statSync(folder).isDirectory()) {
    console.error(`フォルダが見つかりません: ${folder}`);
    process.exit(1);
  }

  console.log(`\n📂 取り込み対象: ${folder}\n`);

  // --- 自動抽出 ---
  const readme = readReadme(folder);
  const pkg = readPackageJson(folder);
  const tags = detectTechTags(folder);
  const github = getGitHubUrl(folder);
  const baseName = path.basename(folder);

  console.log("🔍 自動抽出結果:");
  console.log(`  技術タグ: ${tags.join(", ") || "(なし)"}`);
  console.log(`  GitHub  : ${github || "(未検出)"}\n`);

  // --- 対話確認（自動抽出値を既定に）---
  const title = await ask("タイトル", readme.title || pkg.name || baseName);
  const description = await ask("説明", readme.description || pkg.description || "");
  const slug = slugify(await ask("slug（URL識別子）", slugify(baseName)));

  if (projectExists(slug)) {
    const ok = await askYesNo(`slug "${slug}" は既に存在します。上書きしますか？`, false);
    if (!ok) {
      console.log("中止しました。");
      return;
    }
  }

  const category = await ask("カテゴリ（任意）", "Webアプリ");
  const githubUrl = await ask("GitHub URL（任意）", github || "");
  const liveUrl = await ask("ライブURL（未デプロイなら空）", "");
  const tagsInput = await ask("技術タグ（カンマ区切り）", tags.join(", "));
  const techTags = tagsInput.split(",").map((s) => s.trim()).filter(Boolean);

  const defaultMode: DisplayMode = liveUrl ? "live" : "screenshot";
  const displayMode = await askChoice<DisplayMode>("表示モード", ["live", "detail", "screenshot"], defaultMode);
  const featured = await askYesNo("注目作品として上部に固定しますか？", false);
  const status = await askChoice<ProjectStatus>("公開ステータス", ["published", "draft"], "published");

  // --- スクリーンショット ---
  let screenshot: string | undefined;
  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });

  if (liveUrl && (await askYesNo("ライブURLから自動でスクリーンショットを撮りますか？", true))) {
    const outPng = path.join(SCREENSHOTS_DIR, `${slug}.png`);
    console.log("  📸 撮影中…");
    if (await captureScreenshot(liveUrl, outPng)) {
      screenshot = `${SCREENSHOTS_PUBLIC}/${slug}.png`;
      console.log("  ✓ 撮影しました");
    }
  }
  if (!screenshot) {
    const manual = await ask("スクショ画像のパス（任意・空でスキップ）", "");
    if (manual) {
      const src = path.resolve(manual);
      if (fs.existsSync(src)) {
        const ext = path.extname(src) || ".png";
        const dest = path.join(SCREENSHOTS_DIR, `${slug}${ext}`);
        fs.copyFileSync(src, dest);
        screenshot = `${SCREENSHOTS_PUBLIC}/${slug}${ext}`;
      } else {
        console.log("  ⚠ 指定画像が見つかりません。スクショなしで続行します。");
      }
    }
  }

  // --- 書き出し（メタ情報のみ。ソースは含めない）---
  const data: ProjectData = {
    slug,
    title,
    description,
    techTags,
    category: category || undefined,
    githubUrl: githubUrl || undefined,
    liveUrl: liveUrl || undefined,
    screenshot,
    status,
    displayMode,
    featured,
    createdAt: today(),
    updatedAt: today(),
  };
  const out = writeProject(data);
  console.log(`\n✅ 追加しました: ${path.relative(process.cwd(), out)}`);
  console.log("   （保存したのはメタ情報＋スクショ＋リンクのみ。ソースコードは含めていません）\n");

  // --- git ---
  if (isGitRepo() && (await askYesNo("git に commit しますか？", true))) {
    const files = [out];
    if (screenshot) files.push(path.join(SCREENSHOTS_DIR, path.basename(screenshot)));
    const push = await askYesNo("push もしますか？（Vercelが自動反映）", false);
    try {
      commitAndPush(files, `add portfolio: ${title}`, push);
      console.log(push ? "🚀 commit & push しました。" : "📝 commit しました（push は後で実行してください）。");
    } catch (e) {
      console.log(`  ⚠ git 操作に失敗しました: ${(e as Error).message}`);
    }
  }
}
