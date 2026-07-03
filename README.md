# Portfolio Hub

Claude Code / Codex で作ったアプリ・サイトを **簡単にたくさん掲載** し、知り合いや採用担当者に **クリック1つで見てもらう** ためのポートフォリオ集約サイト。

- 公開カタログサイト（Next.js / Vercel無料枠で常時公開）
- ローカルCLIツール（フォルダを取り込みカタログへ追加 → git push で自動反映）
- 各アプリのライブ配信（静的/フロント→Vercel、フルスタック→Railway/Render）
- ライブリンクの死活監視＋スクリーンショットfallback
- 🎬 動画ポートフォリオ（UEFN制作物・ショート動画などをYouTube埋め込み/リンクで掲載）

詳しくは [SPEC.md](SPEC.md)（仕様）・[TASK.md](TASK.md)（タスク）・**[docs/USAGE.md](docs/USAGE.md)（利用手順書）** を参照。

## 構成（monorepo / npm workspaces）

```
apps/web        … Next.js カタログサイト
packages/cli    … ローカルCLIツール（portfolio コマンド）
docs            … デプロイ手順ドキュメント
```

## セットアップ

```bash
npm install
```

## 開発

```bash
npm run dev        # カタログサイトをローカル起動 (http://localhost:3000)
npm run build      # 本番ビルド
```

## 作品を追加する

```bash
# 1. 作品をGitHubへpush（フルスタックはRailway/Render等でライブURLを取得）
# 2. カタログへ追加
npm run portfolio -- add /path/to/your/project
```

`portfolio add` はフォルダを解析し、README/package.json/pom.xml からメタ情報を抽出、
技術スタックを判定、（ライブURLがあれば）スクリーンショットを撮影し、
`apps/web/content/projects/<slug>.json` を生成して git push します。

> **セキュリティ**: カタログにはメタ情報・スクショ・リンクのみを保存し、
> アプリのソースコードや `.env` 等の秘匿情報は一切含めません。

## 動画（UEFN・ショート動画）を追加する

```bash
npm run portfolio -- add-video https://www.youtube.com/shorts/xxxxxxxx
```

YouTube の通常URL／ショートURLは自動で埋め込み再生に変換されます。それ以外（TikTok等）は
サムネイル表示＋外部リンクになります。詳しい手順は [docs/USAGE.md](docs/USAGE.md) を参照。

## デプロイ

- カタログサイト: Vercel（無料サブドメイン）。詳細は [docs/deploy-static.md](docs/deploy-static.md)。
- フルスタック作品: Railway / Render。詳細は [docs/deploy-fullstack.md](docs/deploy-fullstack.md)。

## 必要な外部サービス（すべて無料枠）

- Vercel / Railway（または Render）/ GitHub
- ローカル: Node.js v20+ / npm v10+
