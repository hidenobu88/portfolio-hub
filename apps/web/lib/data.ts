import fs from "node:fs";
import path from "node:path";
import type { Project, Profile, Video } from "./types";
import { toEmbedUrl } from "./embed";

const contentDir = path.join(process.cwd(), "content");
const projectsDir = path.join(contentDir, "projects");
const videosDir = path.join(contentDir, "videos");

// content/projects/*.json をすべて読み込む
export function getAllProjects(): Project[] {
  if (!fs.existsSync(projectsDir)) return [];
  const files = fs.readdirSync(projectsDir).filter((f) => f.endsWith(".json"));
  return files.map((f) => {
    const raw = fs.readFileSync(path.join(projectsDir, f), "utf-8");
    return JSON.parse(raw) as Project;
  });
}

// 公開中の作品のみ（draft を除外）を並べ替えて返す
export function getPublishedProjects(): Project[] {
  return sortProjects(getAllProjects().filter((p) => p.status === "published"));
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((p) => p.slug === slug);
}

export function getProfile(): Profile {
  const raw = fs.readFileSync(path.join(contentDir, "profile.json"), "utf-8");
  return JSON.parse(raw) as Profile;
}

// featured を先頭に固定し、その後は新着順（createdAt 降順）
export function sortProjects(projects: Project[]): Project[] {
  return [...projects].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return b.createdAt.localeCompare(a.createdAt);
  });
}

// 全作品から技術タグの一覧（重複除去・昇順）を取得
export function getAllTechTags(projects: Project[]): string[] {
  const set = new Set<string>();
  projects.forEach((p) => p.techTags.forEach((t) => set.add(t)));
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

// content/videos/*.json をすべて読み込む（動画ポートフォリオ: UEFN/ショート動画など）
export function getAllVideos(): Video[] {
  if (!fs.existsSync(videosDir)) return [];
  const files = fs.readdirSync(videosDir).filter((f) => f.endsWith(".json"));
  return files.map((f) => {
    const raw = fs.readFileSync(path.join(videosDir, f), "utf-8");
    const v = JSON.parse(raw) as Video;
    // embedUrl が未指定なら videoUrl から自動推定する
    if (!v.embedUrl) v.embedUrl = toEmbedUrl(v.videoUrl);
    return v;
  });
}

export function getPublishedVideos(): Video[] {
  return getAllVideos()
    .filter((v) => v.status === "published")
    .sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return b.createdAt.localeCompare(a.createdAt);
    });
}
