import path from "node:path";
import { fileURLToPath } from "node:url";

// このファイル: packages/cli/src/lib/paths.ts → 4階層上がリポジトリルート
const here = path.dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = path.resolve(here, "../../../..");

export const WEB_CONTENT = path.join(REPO_ROOT, "apps", "web", "content");
export const PROJECTS_DIR = path.join(WEB_CONTENT, "projects");
export const VIDEOS_DIR = path.join(WEB_CONTENT, "videos");
export const SCREENSHOTS_DIR = path.join(REPO_ROOT, "apps", "web", "public", "screenshots");
export const VIDEOS_MEDIA_DIR = path.join(REPO_ROOT, "apps", "web", "public", "videos");

// カタログJSONに書き込む公開パス接頭辞
export const SCREENSHOTS_PUBLIC = "/screenshots";
export const VIDEOS_MEDIA_PUBLIC = "/videos";
