// カタログのデータ型定義（SPEC §5 に対応）

export type ProjectStatus = "published" | "draft";

// カードの主挙動。live=即ライブ起動 / detail=詳細ページ経由 / screenshot=静止画中心
export type DisplayMode = "live" | "detail" | "screenshot";

export interface Project {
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
  createdAt: string; // YYYY-MM-DD
  updatedAt: string; // YYYY-MM-DD
}

export interface Profile {
  name: string;
  title: string;
  bio: string;
  skills: string[];
  github: string;
  contact: {
    email: string;
    formUrl?: string;
  };
}

// ライブリンクの死活状態
export type LiveState = "up" | "sleeping" | "down";

export interface StatusEntry {
  state: LiveState;
  checkedAt: string;
}

export type StatusMap = Record<string, StatusEntry>;

// 動画ポートフォリオ（UEFN制作物・ショート動画など）
// アプリと違い「常時稼働」の概念が無く、動画プラットフォームへのリンク/埋め込みのみで完結する。
export type VideoPlatform = "UEFN" | "YouTube" | "TikTok" | "その他";

export interface Video {
  slug: string;
  title: string;
  description: string;
  platform: VideoPlatform;
  videoUrl: string; // 視聴用URL（YouTube/TikTok等の共有URL）
  embedUrl?: string; // 埋め込み再生用URL（自動生成 or 手動指定）
  thumbnail?: string;
  tags: string[];
  status: ProjectStatus;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}
