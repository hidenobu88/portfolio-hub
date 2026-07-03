import fs from "node:fs";
import path from "node:path";
import { PROJECTS_DIR, VIDEOS_DIR } from "./paths.js";
import type { ProjectData, VideoData } from "./types.js";

export function projectFilePath(slug: string): string {
  return path.join(PROJECTS_DIR, `${slug}.json`);
}

export function projectExists(slug: string): boolean {
  return fs.existsSync(projectFilePath(slug));
}

// カタログJSONを書き出す（保存するのはメタ情報のみ。ソースは一切含めない）
export function writeProject(data: ProjectData): string {
  fs.mkdirSync(PROJECTS_DIR, { recursive: true });
  const out = projectFilePath(data.slug);
  fs.writeFileSync(out, `${JSON.stringify(data, null, 2)}\n`, "utf-8");
  return out;
}

export function readProject(slug: string): ProjectData | undefined {
  const p = projectFilePath(slug);
  if (!fs.existsSync(p)) return undefined;
  return JSON.parse(fs.readFileSync(p, "utf-8")) as ProjectData;
}

export function listProjects(): ProjectData[] {
  if (!fs.existsSync(PROJECTS_DIR)) return [];
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(PROJECTS_DIR, f), "utf-8")) as ProjectData);
}

export function removeProject(slug: string): boolean {
  const p = projectFilePath(slug);
  if (!fs.existsSync(p)) return false;
  fs.rmSync(p);
  return true;
}

// --- 動画（UEFN/ショート動画など） ---

export function videoFilePath(slug: string): string {
  return path.join(VIDEOS_DIR, `${slug}.json`);
}

export function videoExists(slug: string): boolean {
  return fs.existsSync(videoFilePath(slug));
}

export function writeVideo(data: VideoData): string {
  fs.mkdirSync(VIDEOS_DIR, { recursive: true });
  const out = videoFilePath(data.slug);
  fs.writeFileSync(out, `${JSON.stringify(data, null, 2)}\n`, "utf-8");
  return out;
}

export function readVideo(slug: string): VideoData | undefined {
  const p = videoFilePath(slug);
  if (!fs.existsSync(p)) return undefined;
  return JSON.parse(fs.readFileSync(p, "utf-8")) as VideoData;
}

export function listVideos(): VideoData[] {
  if (!fs.existsSync(VIDEOS_DIR)) return [];
  return fs
    .readdirSync(VIDEOS_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(VIDEOS_DIR, f), "utf-8")) as VideoData);
}

export function removeVideo(slug: string): boolean {
  const p = videoFilePath(slug);
  if (!fs.existsSync(p)) return false;
  fs.rmSync(p);
  return true;
}
