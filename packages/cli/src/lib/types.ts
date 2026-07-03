// カタログのデータ型（apps/web/lib/types.ts と同一構造）

export type ProjectStatus = "published" | "draft";
export type DisplayMode = "live" | "detail" | "screenshot";

export interface ProjectData {
  slug: string;
  title: string;
  description: string;
  techTags: string[];
  category?: string;
  githubUrl?: string;
  liveUrl?: string;
  screenshot?: string;
  status: ProjectStatus;
  displayMode: DisplayMode;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

// 動画ポートフォリオ（UEFN制作物・ショート動画など）
export type VideoPlatform = "UEFN" | "YouTube" | "TikTok" | "その他";

export interface VideoData {
  slug: string;
  title: string;
  description: string;
  platform: VideoPlatform;
  videoUrl: string;
  thumbnail?: string;
  tags: string[];
  status: ProjectStatus;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}
