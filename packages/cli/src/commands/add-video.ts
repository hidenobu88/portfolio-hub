import fs from "node:fs";
import path from "node:path";
import { commitAndPush, isGitRepo } from "../lib/git.js";
import { SCREENSHOTS_DIR, SCREENSHOTS_PUBLIC, VIDEOS_MEDIA_DIR, VIDEOS_MEDIA_PUBLIC } from "../lib/paths.js";
import { ask, askChoice, askYesNo } from "../lib/prompt.js";
import { slugify, today } from "../lib/slug.js";
import type { VideoData, VideoPlatform } from "../lib/types.js";
import { videoExists, writeVideo } from "../lib/write.js";

const PLATFORMS: readonly VideoPlatform[] = ["UEFN", "YouTube", "TikTok", "その他"];
const VIDEO_EXTENSIONS = [".mp4", ".webm", ".mov", ".m4v"];

// GitHub は1ファイル100MBを超えると通常pushで拒否される（Git LFS必須）。
// 事前に警告し、意図せず巨大ファイルをコミットするのを防ぐ。
const GITHUB_HARD_LIMIT_BYTES = 100 * 1024 * 1024;
const WARN_SIZE_BYTES = 50 * 1024 * 1024;

function looksLikeUrl(input: string): boolean {
  return /^https?:\/\//i.test(input);
}

// 動画は「共有URL（YouTube等）」または「ローカルの動画ファイルそのもの」の
// どちらを渡しても登録できる。フォルダ取り込み(add)と違い、動画は1ファイル単位のため
// 引数だけで完結する。
export async function addVideoCommand(inputArg?: string): Promise<void> {
  if (!inputArg) {
    console.error("使い方: portfolio add-video <動画のURLまたはファイルパス>");
    console.error("例1  : portfolio add-video https://www.youtube.com/shorts/xxxxxxxx");
    console.error("例2  : portfolio add-video ~/Desktop/my-short.mp4");
    process.exit(1);
  }

  const isUrl = looksLikeUrl(inputArg);
  let localFilePath: string | undefined;

  if (!isUrl) {
    localFilePath = path.resolve(inputArg.replace(/^~(?=$|\/)/, process.env.HOME || ""));
    if (!fs.existsSync(localFilePath) || !fs.statSync(localFilePath).isFile()) {
      console.error(`ファイルが見つかりません: ${localFilePath}`);
      process.exit(1);
    }
    const ext = path.extname(localFilePath).toLowerCase();
    if (!VIDEO_EXTENSIONS.includes(ext)) {
      console.error(`対応していない拡張子です（対応: ${VIDEO_EXTENSIONS.join(", ")}）: ${ext}`);
      process.exit(1);
    }
    const size = fs.statSync(localFilePath).size;
    if (size >= GITHUB_HARD_LIMIT_BYTES) {
      console.error(
        `\n⚠ このファイルは ${(size / 1024 / 1024).toFixed(1)}MB あり、GitHubの1ファイル100MB制限を超えています。\n` +
          "  YouTube等にアップロードして共有URLを登録する方法をおすすめします\n" +
          "  （例: portfolio add-video https://www.youtube.com/shorts/xxxxxxxx）。\n",
      );
      process.exit(1);
    }
    if (size >= WARN_SIZE_BYTES) {
      console.log(`\n⚠ サイズが大きめです（${(size / 1024 / 1024).toFixed(1)}MB）。リポジトリが重くなる場合があります。\n`);
    }
  }

  console.log(`\n🎬 動画を追加: ${isUrl ? inputArg : `ローカルファイル (${path.basename(localFilePath!)})`}\n`);

  const title = await ask("タイトル");
  const description = await ask("説明", "");
  const platform = await askChoice<VideoPlatform>("プラットフォーム", PLATFORMS, "UEFN");
  const slug = slugify(await ask("slug（URL識別子）", slugify(title || "video")));

  if (videoExists(slug)) {
    const ok = await askYesNo(`slug "${slug}" は既に存在します。上書きしますか？`, false);
    if (!ok) {
      console.log("中止しました。");
      return;
    }
  }

  const tagsInput = await ask("タグ（カンマ区切り）", platform === "UEFN" ? "UEFN, ショート動画" : "");
  const tags = tagsInput.split(",").map((s) => s.trim()).filter(Boolean);
  const featured = await askYesNo("注目動画として上部に固定しますか？", false);
  const status = await askChoice<"published" | "draft">("公開ステータス", ["published", "draft"], "published");

  // 動画URLの確定: ローカルファイルなら public/videos にコピーしてサイト内パスに変換
  let videoUrl: string;
  const filesToCommit: string[] = [];
  if (localFilePath) {
    fs.mkdirSync(VIDEOS_MEDIA_DIR, { recursive: true });
    const ext = path.extname(localFilePath).toLowerCase();
    const dest = path.join(VIDEOS_MEDIA_DIR, `${slug}${ext}`);
    fs.copyFileSync(localFilePath, dest);
    videoUrl = `${VIDEOS_MEDIA_PUBLIC}/${slug}${ext}`;
    filesToCommit.push(dest);
    console.log(`  ✓ 動画ファイルを取り込みました: apps/web/public${videoUrl}`);
  } else {
    videoUrl = inputArg;
  }

  // サムネイル（任意の手動指定。ローカル動画は <video> のposterとしても使われる）
  let thumbnail: string | undefined;
  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
  const manual = await ask("サムネイル画像のパス（任意・空でスキップ）", "");
  if (manual) {
    const src = path.resolve(manual);
    if (fs.existsSync(src)) {
      const ext = path.extname(src) || ".png";
      const dest = path.join(SCREENSHOTS_DIR, `${slug}${ext}`);
      fs.copyFileSync(src, dest);
      thumbnail = `${SCREENSHOTS_PUBLIC}/${slug}${ext}`;
      filesToCommit.push(dest);
    } else {
      console.log("  ⚠ 指定画像が見つかりません。サムネイルなしで続行します。");
    }
  }

  const data: VideoData = {
    slug,
    title,
    description,
    platform,
    videoUrl,
    thumbnail,
    tags,
    status,
    featured,
    createdAt: today(),
    updatedAt: today(),
  };
  const out = writeVideo(data);
  filesToCommit.unshift(out);
  console.log(`\n✅ 追加しました: ${path.relative(process.cwd(), out)}\n`);

  if (isGitRepo() && (await askYesNo("git に commit しますか？", true))) {
    const push = await askYesNo("push もしますか？（Vercelが自動反映）", false);
    try {
      commitAndPush(filesToCommit, `add video: ${title}`, push);
      console.log(push ? "🚀 commit & push しました。" : "📝 commit しました（push は後で実行してください）。");
    } catch (e) {
      console.log(`  ⚠ git 操作に失敗しました: ${(e as Error).message}`);
    }
  }
}
