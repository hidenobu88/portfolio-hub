# CLAUDE.md — Portfolio Hub プロジェクト運用ルール

このリポジトリは、自作アプリを集約して公開する **ポートフォリオ集約サイト** です。
詳細仕様は [SPEC.md](SPEC.md)、タスクは [TASK.md](TASK.md) を参照。

## プロジェクト概要
- **公開カタログサイト** (`apps/web`): Next.js。`content/**` のJSONを読んで静的生成し、Vercel無料枠で常時公開。
- **ローカルCLIツール** (`packages/cli`): フォルダを取り込みカタログへ追加 → git push で自動反映。
- **各アプリのライブ**: 静的/フロント→Vercel、フルスタック→Railway/Render。ライブURLをカタログに記録。
- **動画ポートフォリオ**: UEFN制作物・ショート動画などを共有URL起点で登録（YouTubeは自動埋め込み）。

利用手順の全体像は [docs/USAGE.md](docs/USAGE.md) を参照（誰が読んでも分かる詳細ガイド）。

## 絶対に守るルール
1. **ドキュメントは日本語で記述する**（ユーザー方針）。
2. **カタログにアプリのソースコード・秘匿情報（`.env` / APIキー等）を含めない**。
   カタログが保持するのは「メタ情報＋スクリーンショット＋リンク」のみ。ソースは各作品のGitHubリポジトリに存置する。
3. データは `apps/web/content/` 配下のJSONで管理（1作品=1ファイル）。DBは使わない。
4. 表示言語は日本語のみ。ただしデータ構造は将来の多言語化を壊さない。

## ディレクトリ規約
- 作品データ: `apps/web/content/projects/<slug>.json`（`slug` はファイル名と一致）
- 動画データ: `apps/web/content/videos/<slug>.json`（UEFN・ショート動画など）
- プロフィール: `apps/web/content/profile.json`
- 死活情報: `apps/web/content/status.json`（GitHub Actionsが更新）
- スクリーンショット/サムネイル: `apps/web/public/screenshots/<slug>.(png|svg)`

## 作品追加フロー
1. 作品を作り、GitHubにpush。
2. （フルスタックなら）Railway/Render に初回だけ手動接続してライブURLを取得。
3. `portfolio add <folder>` を実行 → 抽出・スクショ・対話確認 → JSON生成 → git push。
4. Vercel が自動再ビルドし、カタログサイトに反映。

## 動画追加フロー
1. 動画をYouTube等に投稿し、共有URLを取得。
2. `portfolio add-video <url>` を実行 → 対話確認 → JSON生成 → git push。
3. YouTube URLは自動で埋め込み再生になる。それ以外はサムネイル+外部リンク表示。

## 主要コマンド
- `npm run dev` … カタログサイトをローカル起動
- `npm run build` … カタログサイトをビルド
- `portfolio add <folder>` … 作品を追加（`packages/cli`）
- `portfolio list` / `portfolio edit <slug>` / `portfolio remove <slug>` … 作品の補助
- `portfolio add-video <url>` … 動画を追加
- `portfolio list-videos` / `portfolio remove-video <slug>` … 動画の補助

## デザイン方針
モダン・ダーク基調（黒背景＋微細グリッド＋カラフルなグロー演出、glassmorphismカード、グラデーション見出し）。採用担当者に「かっこいい」印象を与えることを優先。
