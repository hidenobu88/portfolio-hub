# Portfolio Hub 仕様書（SPEC）

Claude Code / Codex で作った多数のアプリ・サイトを **簡単にたくさん掲載** し、知り合いや採用担当者に **クリック1つで見てもらう** ためのポートフォリオ集約サイト。

- 最終更新: 2026-07-01
- ステータス: 確定版（実装フェーズ／動画ポートフォリオ機能追加済み）

---

## 1. 目的とゴール

| 項目 | 内容 |
|---|---|
| 主目的 | 自作アプリを一箇所に集約し、採用担当者・知人に1クリックで見てもらう |
| 掲載体験 | ローカルのプロジェクトフォルダを取り込むだけで、完成・未完成を問わず一覧に追加できる |
| 閲覧体験 | 一覧から即ライブ起動を基本に、内容に応じて詳細ページ／スクショ表示へ自在に切替 |
| 継続性 | 中程度の点数を随時追加。1作品あたりの手間は最小限に |

### 非ゴール（今回のスコープ外）
英語UI、独自ドメイン、アクセス解析、履歴書PDF/SNSリンク、ドラッグ&ドロップGUI、PaaS APIによる初回デプロイ全自動、カタログ用DB。
いずれも **データ構造・構成上は将来追加できる形** を保つ。

---

## 2. 前提（重要な制約）

1. **作品はフルスタックが中心**: Java / Spring Boot + React + TypeScript + PostgreSQL。HTML/CSSも含む。GitHubで管理。
   → 「フォルダを置くだけでライブ公開」は不可能。JVMサーバー+DBの常時稼働が必要。
2. **ブラウザ単体の限界**: Webページ単体では任意フォルダの `.git` 読み取り・ビルド・スクリーンショット撮影ができない。
   → フォルダ取り込みは **ローカルCLIツール** が担う。
3. **無料枠の挙動**: 無料PaaSのフルスタックアプリはスリープ（コールド起動30〜60秒）や月間稼働上限で停止する。
   → 採用担当者が壊れた画面を踏まないための **死活監視＋フォールバック** を設計に組み込む。

---

## 3. アーキテクチャ

```
[ローカルPC]                              [クラウド(すべて無料枠)]
 各アプリのフォルダ                         Vercel: カタログサイト(常時公開)
   │  portfolio add <folder>                  ▲  git push で自動再ビルド
   ▼                                          │
 CLIツール ── メタ抽出/技術判定/スクショ ───> カタログRepo (Next.js + content/*.json)
   │                                          │ 読込
   └── git commit & push ─────────────────────┘
                                           Railway/Render: 各フルスタックアプリ(初回のみ手動接続)
                                           GitHub Actions(cron): liveURL死活監視 → status.json 更新
```

- **公開カタログサイト**: Next.js（App Router / TypeScript / Tailwind CSS）。`content/**` のJSONを読み込み静的生成。Vercel無料枠で常時公開。
- **ローカルCLIツール**: Node/TS。フォルダを解析して `content/projects/<slug>.json` とスクリーンショットを生成し、git push で Vercel に自動反映。
- **各アプリのライブ配信**: 静的/フロント→Vercel、フルスタック→Railway/Render（無料枠+マネージドPostgreSQL）。初回のみ手動接続、以後は git push で自動デプロイ。ライブURLはカタログに記録。
- **死活監視**: GitHub Actions の cron が各 liveURL を ping し `status.json` を更新。サイトはそれを読んでステータスバッジを表示（CORS回避のため監視はサーバー側=Actionsで実施）。

### 設計原則（セキュリティ）
カタログには **メタ情報＋スクリーンショット＋リンクのみ** を保存し、**アプリのソースコードは一切含めない**（ソースは各自のGitHubリポジトリに存置）。
これにより `.env`・APIキー等の秘匿情報が公開カタログへ漏れるリスクを構造的に排除する。

---

## 4. リポジトリ構成（monorepo / npm workspaces）

```
Claude-Code/
├── SPEC.md / TASK.md / CLAUDE.md / README.md
├── package.json                 … workspaces ルート
├── apps/web/                    … Next.js カタログサイト
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx             … トップ: プロフィール + 作品グリッド + 動画ギャラリー + 発見UI
│   │   └── projects/[slug]/page.tsx … 詳細ページ
│   ├── components/              … ProfileHeader / FilterableGallery / ProjectCard /
│   │                              SearchBox / TechFilter / StatusBadge / TechTag /
│   │                              VideoGallery / VideoCard
│   ├── lib/                     … types.ts / data.ts / status.ts / embed.ts
│   ├── content/
│   │   ├── profile.json         … 自己紹介/スキル/GitHub/連絡先
│   │   ├── status.json          … Actionsが更新する死活情報
│   │   ├── projects/*.json      … 1作品=1ファイル
│   │   └── videos/*.json        … 1動画=1ファイル（UEFN/ショート動画など）
│   └── public/screenshots/*.png(.svg)
├── packages/cli/               … ローカルCLIツール
│   └── src/ index.ts / commands/(add/edit/list/remove + add-video/list-videos/remove-video) /
│              lib/(extract/detect/git/screenshot/write/prompt)
├── docs/ deploy-fullstack.md / deploy-static.md / USAGE.md
└── .github/workflows/health-check.yml
```

---

## 5. データモデル

### 5.1 作品 `content/projects/<slug>.json`

| フィールド | 型 | 必須 | 説明 |
|---|---|---|---|
| `slug` | string | ○ | URL識別子（英数・ハイフン）。ファイル名と一致 |
| `title` | string | ○ | 作品タイトル |
| `description` | string | ○ | 概要説明 |
| `techTags` | string[] | ○ | 技術タグ（React, Spring Boot, PostgreSQL 等） |
| `category` | string | – | 分類（Webアプリ / ツール 等） |
| `githubUrl` | string | – | ソースリポジトリURL |
| `liveUrl` | string | – | 公開URL（なければ未デプロイ扱い） |
| `screenshot` | string | – | スクショパス（`/screenshots/<slug>.png`） |
| `status` | `"published" \| "draft"` | ○ | `draft` は一覧非表示 |
| `displayMode` | `"live" \| "detail" \| "screenshot"` | ○ | カードの主挙動（後述） |
| `featured` | boolean | ○ | 注目作品（上部にピン留め） |
| `createdAt` | string(YYYY-MM-DD) | ○ | 作成日（新着順ソート用） |
| `updatedAt` | string(YYYY-MM-DD) | ○ | 更新日 |

### 5.2 プロフィール `content/profile.json`

`name` / `title` / `bio` / `skills: string[]` / `github: string` / `contact: { email: string, formUrl?: string }`

### 5.3 死活情報 `content/status.json`

`{ [slug]: { state: "up" | "sleeping" | "down", checkedAt: string } }`

### 5.4 動画 `content/videos/<slug>.json`

UEFN（Fortniteクリエイティブ）制作物やショート動画を掲載するためのデータ。アプリと違い「常時稼働」の概念が無く、動画プラットフォームへのリンク/埋め込みのみで完結する。

| フィールド | 型 | 必須 | 説明 |
|---|---|---|---|
| `slug` | string | ○ | URL識別子。ファイル名と一致 |
| `title` | string | ○ | 動画タイトル |
| `description` | string | ○ | 概要説明 |
| `platform` | `"UEFN" \| "YouTube" \| "TikTok" \| "その他"` | ○ | 制作・投稿プラットフォーム |
| `videoUrl` | string | ○ | 視聴用の共有URL（YouTube/TikTok等）、または取り込んだ動画ファイルのサイト内パス（`/videos/<slug>.mp4`） |
| `embedUrl` | string | – | 埋め込み再生用URL。未指定なら `videoUrl` から自動推定（YouTube通常/ショート対応） |
| `thumbnail` | string | – | サムネイル画像パス（埋め込み不可の場合の表示、またはローカル動画の`<video>`poster に使用） |
| `tags` | string[] | ○ | タグ（UEFN, Verse, ショート動画 等） |
| `status` | `"published" \| "draft"` | ○ | `draft` は非表示 |
| `featured` | boolean | ○ | 注目動画（上部にピン留め） |
| `createdAt` / `updatedAt` | string(YYYY-MM-DD) | ○ | 日付 |

---

## 6. 機能仕様

### 6.1 トップページ
- **プロフィール**: 名前・肩書き・自己紹介・スキル・GitHubリンク・連絡先（メール/フォーム）。
- **作品グリッド**: カード（スクショ・タイトル・技術タグ・ステータスバッジ）を並べる。
- **発見・整理**: 注目作品ピン留め（featured を上部固定）／技術タグ絞り込み／キーワード検索（タイトル・説明）／新着順ソート。
- `status: draft` の作品は非表示。

### 6.2 表示モード（`displayMode`）と既定ロジック
- `live`: カードクリックで liveURL を別タブで即起動（＋詳細ページへのリンクも併設）。
- `detail`: 詳細ページを経由（説明・技術・スクショ・GitHub/ライブボタン）。
- `screenshot`: スクショ中心表示（未完成・簡単なもの向け。ライブは任意）。
- **CLIの自動判定**: liveURLあり→`live` ／ liveURLなし→`screenshot`。以後ユーザーが上書き可。
- 詳細ページ（`/projects/[slug]`）は全作品で常に用意し「即ライブ／詳細も」を両立。

### 6.3 ライブリンクの信頼性（死活監視＋フォールバック）
- ステータスバッジ: **稼働中 / スリープ / 停止** を表示。
- スリープ・停止時: スクショ表示にフォールバックし「起動に数十秒かかる場合があります」と案内。
- 監視は GitHub Actions（cron、例: 30分毎）が liveURL を ping → `status.json` を更新 → commit。

### 6.4 ローカルCLIツール
- `portfolio add <folder>`: フォルダを解析してカタログへ追加。
  - 抽出: README.md（タイトル/説明）、package.json / pom.xml（依存・技術）、`.git/config`（GitHub URL）。
  - 判定: ファイル構成から技術スタック（Java/Spring Boot/React/PostgreSQL 等）を推定しタグ化。
  - スクショ: liveURL があれば Playwright で自動撮影。なければ手動で画像パスを指定。
  - 対話確認: liveUrl / displayMode / featured / status / category を確認・補完。
  - 反映: `content/projects/<slug>.json` とスクショを生成 → git commit & push（Vercel自動反映）。
- 補助コマンド: `portfolio list` / `portfolio edit <slug>` / `portfolio remove <slug>`。

### 6.5 動画ポートフォリオ（UEFN・ショート動画）
- トップページに「🎬 動画ポートフォリオ」セクションを作品グリッドの下に表示（縦長9:16のカードグリッド）。
- 登録方法は2通り（`portfolio add-video <引数>` の引数で自動判別）:
  1. **共有URL**（YouTube等）: YouTube の通常URL／ショートURLは自動的に iframe 埋め込み再生に変換される（`lib/embed.ts`）。埋め込み非対応（TikTok・その他）はサムネイル表示＋「元の動画を開く」リンクにフォールバック。
  2. **ローカル動画ファイル**（mp4/webm/mov/m4v）: `apps/web/public/videos/<slug>.<ext>` に取り込み、サイト内で `<video>` タグにより直接再生（YouTube等へのアップロード不要）。1ファイル100MB以上はGitHubの制限に抵触するため事前に警告・拒否する。
- CLI: `portfolio add-video <url|ファイルパス>` で追加。フォルダ取り込みではなく **共有URL または 動画ファイル単体を起点に登録**する点が作品(`add`)と異なる。
  - 対話確認: タイトル/説明/プラットフォーム/タグ/featured/status/サムネイル（任意）。
  - 補助コマンド: `portfolio list-videos` / `portfolio remove-video <slug>`。
- `draft` は非表示、`featured` は上部固定（作品と同じロジック）。

---

## 7. 非機能要件

| 項目 | 要件 |
|---|---|
| コスト | すべて無料枠（Vercel / Railway or Render / GitHub Actions）で運用可能 |
| セキュリティ | カタログにソース・秘匿情報を含めない（§3 設計原則）。生成物はメタ＋スクショ＋リンクのみ |
| 可用性 | カタログサイトは常時公開・高速（静的生成）。各アプリのスリープは死活監視で吸収 |
| 保守性 | データはGit管理のJSONでバージョン管理。1作品=1ファイルで差分が明快 |
| 拡張性 | 言語（英語）・独自ドメイン・GUI・解析を後付けできる構造 |
| 言語 | 表示は日本語のみ（データ構造は将来の多言語化を許容） |
| デザイン | モダン・ダーク基調（黒背景＋グリッド＋カラフルなグロー、glassmorphismカード、グラデーション見出し）。採用担当者に「かっこいい」第一印象を与える演出重視 |

---

## 8. 要準備の外部サービス（すべて無料枠）

1. **Vercel アカウント** … カタログサイト＋静的/フロント作品のホスティング。
2. **Railway または Render アカウント** … フルスタック作品＋マネージドPostgreSQL。
3. **GitHub アカウント** … カタログRepo＋各作品Repo＋Actions（既に利用中）。
4. ローカル: **Node.js / npm**（導入済み: Node v20 / npm v10）。CLIのスクショに **Playwright**。

---

## 9. 受け入れ基準（完成の定義）

- [ ] `npm run dev` でカタログサイトが起動し、サンプルデータでプロフィール＋グリッドが表示される。
- [ ] 技術タグ絞り込み・キーワード検索・新着順・featured上部固定・draft非表示が機能する。
- [ ] 作品カードから liveURL が別タブで起動する（`live` モード）。
- [ ] `portfolio add <folder>` でJSON＋スクショが生成され、対話確認を経て git push される。
- [ ] health-check ワークフローで `status.json` が更新され、稼働中/スリープ/停止バッジとスクショフォールバックが表示される。
- [ ] 生成物にアプリのソース・`.env` が含まれない。
- [ ] Vercel の無料URLを別端末/シークレットウィンドウで開き、クリック1つで閲覧できる。
- [ ] 動画ポートフォリオセクションが表示され、YouTube URLは埋め込み再生、それ以外はサムネイル+外部リンクで表示される。
- [ ] `portfolio add-video <url>` で動画JSONが生成され、対話確認を経て git push される。
