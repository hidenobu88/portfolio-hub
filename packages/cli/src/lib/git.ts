import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { REPO_ROOT } from "./paths.js";

function normalizeGitHub(url: string): string {
  let u = url.trim().replace(/\.git$/, "");
  const ssh = u.match(/^git@github\.com:(.+)$/);
  if (ssh) return `https://github.com/${ssh[1]}`;
  const scp = u.match(/^ssh:\/\/git@github\.com\/(.+)$/);
  if (scp) return `https://github.com/${scp[1]}`;
  return u;
}

// 対象フォルダの origin リモートから GitHub URL を取得
export function getGitHubUrl(folder: string): string | undefined {
  try {
    const remote = execFileSync("git", ["remote", "get-url", "origin"], {
      cwd: folder,
      stdio: ["ignore", "pipe", "ignore"],
    })
      .toString()
      .trim();
    if (remote) return normalizeGitHub(remote);
  } catch {
    /* fall through */
  }
  // フォールバック: .git/config を直接読む
  const cfg = path.join(folder, ".git", "config");
  if (fs.existsSync(cfg)) {
    const m = fs.readFileSync(cfg, "utf-8").match(/url\s*=\s*(.+)/);
    if (m) return normalizeGitHub(m[1]);
  }
  return undefined;
}

// カタログリポジトリで add → commit（必要なら push）
export function commitAndPush(files: string[], message: string, push: boolean): void {
  const rel = files.map((f) => path.relative(REPO_ROOT, f));
  execFileSync("git", ["add", ...rel], { cwd: REPO_ROOT, stdio: "inherit" });
  execFileSync("git", ["commit", "-m", message], { cwd: REPO_ROOT, stdio: "inherit" });
  if (push) execFileSync("git", ["push"], { cwd: REPO_ROOT, stdio: "inherit" });
}

// リポジトリが git 管理下かどうか
export function isGitRepo(): boolean {
  try {
    execFileSync("git", ["rev-parse", "--is-inside-work-tree"], {
      cwd: REPO_ROOT,
      stdio: ["ignore", "pipe", "ignore"],
    });
    return true;
  } catch {
    return false;
  }
}
