import fs from "node:fs";
import path from "node:path";
import { readPackageJson, readPomXml } from "./extract.js";

function fileExists(folder: string, name: string): boolean {
  return fs.existsSync(path.join(folder, name));
}

// 直下＋1階層だけを対象に、指定拡張子のファイルが存在するか（深い再帰は避ける）
function hasExtensionShallow(folder: string, exts: string[]): boolean {
  const check = (dir: string): boolean => {
    let entries: fs.Dirent[];
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return false;
    }
    for (const e of entries) {
      if (e.isFile() && exts.some((ext) => e.name.toLowerCase().endsWith(ext))) return true;
    }
    return false;
  };
  if (check(folder)) return true;
  // 1階層下も確認（node_modules 等は除外）
  try {
    for (const e of fs.readdirSync(folder, { withFileTypes: true })) {
      if (e.isDirectory() && !["node_modules", ".git", "dist", "build", "target", ".next"].includes(e.name)) {
        if (check(path.join(folder, e.name))) return true;
      }
    }
  } catch {
    /* ignore */
  }
  return false;
}

// フォルダ構成から技術スタックのタグを推定
export function detectTechTags(folder: string): string[] {
  const tags = new Set<string>();
  const { deps } = readPackageJson(folder);
  const dep = (name: string) => deps.some((d) => d === name || d.startsWith(`${name}/`) || d.startsWith(`@${name}`));

  // フロントエンド
  if (dep("react")) tags.add("React");
  if (dep("next")) tags.add("Next.js");
  if (dep("vue")) tags.add("Vue");
  if (dep("svelte")) tags.add("Svelte");
  if (deps.includes("typescript") || fileExists(folder, "tsconfig.json")) tags.add("TypeScript");
  else if (deps.length > 0) tags.add("JavaScript");

  // バックエンド (Java/Spring)
  const pom = readPomXml(folder);
  if (pom.hasJava || fileExists(folder, "build.gradle") || fileExists(folder, "build.gradle.kts")) tags.add("Java");
  if (pom.hasSpringBoot) tags.add("Spring Boot");
  if (pom.hasPostgres) tags.add("PostgreSQL");

  // その他
  if (hasExtensionShallow(folder, [".html", ".css"])) tags.add("HTML/CSS");
  if (dep("express") || dep("fastify")) tags.add("Node.js");
  if (hasExtensionShallow(folder, [".py"])) tags.add("Python");
  if (fileExists(folder, "Dockerfile") || fileExists(folder, "docker-compose.yml")) tags.add("Docker");

  return Array.from(tags);
}
