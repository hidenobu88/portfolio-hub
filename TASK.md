# Portfolio Hub タスク一覧（TASK）

[SPEC.md](SPEC.md) を実装するためのタスク分解。上から順に進めることを想定。
記号: `[ ]` 未着手 / `[~]` 進行中 / `[x]` 完了

---

## フェーズ0: 基盤セットアップ
- [ ] `SPEC.md` 作成（確定仕様）
- [ ] `TASK.md` 作成（本ファイル）
- [ ] `CLAUDE.md` にプロジェクト運用ルールを記述
- [ ] `README.md` 作成（概要・使い方・セットアップ）
- [ ] ルート `package.json` を npm workspaces で初期化（`apps/*`, `packages/*`）
- [ ] `.gitignore` 作成（node_modules / .next / .env / OS生成物 など）
- [ ] git リポジトリ初期化

## フェーズ1: カタログサイト MVP（apps/web）
- [ ] Next.js（App Router / TypeScript）雛形を作成（`package.json` / `tsconfig.json` / `next.config.mjs`）
- [ ] Tailwind CSS 導入・テーマ設定（明るく親しみ：白基調・カラフル・角丸）
- [ ] 型定義 `lib/types.ts`（Project / Profile / Status）
- [ ] データローダ `lib/data.ts`（`content/projects/*.json`・`profile.json` 読込、draft除外、featured/新着ソート）
- [ ] 死活情報ローダ `lib/status.ts`（`content/status.json` 読込）
- [ ] `app/layout.tsx`（全体レイアウト・フォント・背景）
- [ ] `components/ProfileHeader.tsx`（名前/肩書き/自己紹介/スキル/GitHub/連絡先）
- [ ] `components/ProjectCard.tsx`（スクショ/タイトル/タグ/ステータスバッジ/表示モード別挙動）
- [ ] `components/StatusBadge.tsx`（稼働中/スリープ/停止）
- [ ] `components/TechTag.tsx`
- [ ] `app/page.tsx`（トップ: プロフィール + 作品グリッド）
- [ ] `app/projects/[slug]/page.tsx`（詳細ページ: 説明/技術/スクショ/GitHub・ライブボタン）
- [ ] サンプルデータ作成（`profile.json` + 作品 3〜4件 + サンプルスクショ）
- [ ] ローカル表示確認（`npm run dev`）

## フェーズ2: 発見・整理機能
- [ ] `components/SearchBox.tsx`（タイトル・説明のキーワード検索）
- [ ] `components/TechFilter.tsx`（技術タグ絞り込み）
- [ ] `components/FilterableGallery.tsx`（検索・絞り込み・新着順・featured上部固定を統合。クライアントコンポーネント）
- [ ] `status: draft` の非表示制御を確認
- [ ] 表示モード（live / detail / screenshot）別のカード挙動を実装・確認

## フェーズ2.5: 動画ポートフォリオ（UEFN・ショート動画）
- [ ] 型定義 `lib/types.ts` に `Video` を追加
- [ ] `lib/embed.ts`（YouTube通常/ショートURL → 埋め込みURL変換）
- [ ] データローダ `lib/data.ts` に `getAllVideos` / `getPublishedVideos` を追加
- [ ] `components/VideoCard.tsx`（縦長9:16。埋め込み再生 or サムネイル+外部リンク）
- [ ] `components/VideoGallery.tsx`（トップページの動画セクション）
- [ ] `app/page.tsx` に動画セクションを統合
- [ ] サンプル動画データ + サムネイルSVGを作成
- [ ] CLI: `commands/add-video.ts` / `list-videos.ts` / `remove-video.ts`
- [ ] `packages/cli/src/lib/write.ts` に動画の読み書き関数を追加

## フェーズ3: ローカルCLIツール（packages/cli）
- [ ] `package.json`（bin: `portfolio`）/ `tsconfig.json`
- [ ] `src/index.ts`（コマンドルータ。commander もしくは軽量実装）
- [ ] `src/lib/extract.ts`（README / package.json / pom.xml の解析）
- [ ] `src/lib/detect.ts`（ファイル構成から技術スタック判定 → タグ）
- [ ] `src/lib/git.ts`（`.git/config` から GitHub URL 取得、commit & push）
- [ ] `src/lib/screenshot.ts`（Playwright で liveURL 撮影、失敗時は手動指定）
- [ ] `src/lib/write.ts`（`content/projects/<slug>.json` 生成 + スクショ保存）
- [ ] `src/commands/add.ts`（`portfolio add <folder>`：抽出→対話確認→書込→push）
- [ ] `src/commands/list.ts` / `edit.ts` / `remove.ts`（補助コマンド）
- [ ] サンプルフォルダで動作確認（生成物にソース/.envを含めないことを確認）

## フェーズ4: ライブ死活監視
- [ ] `.github/workflows/health-check.yml`（cron で各 liveURL を ping）
- [ ] 監視スクリプト（`status.json` を更新 → commit）
- [ ] サイト側: スリープ/停止時のスクショフォールバック＋「起動に数十秒」案内
- [ ] 手動実行で `status.json` 更新とバッジ表示を確認

## フェーズ5: デプロイ運用ドキュメント
- [ ] `docs/deploy-fullstack.md`（Railway/Render に Spring Boot + PostgreSQL を初回接続する手順）
- [ ] `docs/deploy-static.md`（Vercel に静的/フロントを接続する手順）
- [ ] カタログサイト自体の Vercel デプロイ手順（無料サブドメイン）
- [ ] `CLAUDE.md` に運用ルール（作品追加フロー・ディレクトリ規約）を反映
- [ ] `docs/USAGE.md`（誰が読んでも分かるサイト利用手順書。セットアップ〜作品/動画追加〜公開まで）

## フェーズ6: 将来拡張（今回スコープ外・設計上は追加可能に）
- [ ] ドラッグ&ドロップ GUI（Tauri / Electron）
- [ ] 英語対応（多言語）
- [ ] 独自ドメイン
- [ ] PaaS API による初回デプロイ全自動
- [ ] アクセス解析 / 履歴書PDF / SNSリンク

---

## 検証チェックリスト（[SPEC.md](SPEC.md) §9 受け入れ基準）
- [ ] `npm run dev` でトップ（プロフィール＋グリッド）が表示される
- [ ] タグ絞り込み・検索・新着順・featured固定・draft非表示が動く
- [ ] カードから liveURL が別タブ起動する
- [ ] `portfolio add <folder>` でJSON＋スクショ生成→push まで通る
- [ ] health-check で `status.json` 更新→バッジ＋フォールバック表示
- [ ] 生成物にソース/.env が含まれない
- [ ] Vercel 公開URLを別端末で開きクリック1つで閲覧できる
- [ ] 動画セクションが表示され、YouTube埋め込み/サムネイルフォールバックが動く
- [ ] `portfolio add-video <url>` でJSON生成→push まで通る
