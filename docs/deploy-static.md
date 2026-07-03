# デプロイ手順（カタログサイト / 静的・フロントエンド作品）

Vercel の無料枠を使って公開します。カタログサイト本体も、静的サイトや React などのフロントエンド作品も同じ流れです。

## 前提
- GitHub アカウント（リポジトリを公開済み）
- Vercel アカウント（GitHubで無料サインアップ）

## A. カタログサイト本体を公開する

1. このリポジトリを GitHub に push する。
2. [vercel.com](https://vercel.com) にログイン →「Add New… → Project」。
3. このリポジトリを Import する。
4. 設定（monorepo のため下記を指定）:
   - **Root Directory**: `apps/web`
   - **Framework Preset**: Next.js（自動検出）
   - Build/Install コマンドは既定のままでOK
5. 「Deploy」を押す → 数十秒で `https://<プロジェクト名>.vercel.app` が発行される。
6. 以降は GitHub に push するたびに自動再デプロイされる。
   - `portfolio add` で作品を追加して push すれば、そのままサイトに反映される。

> 独自ドメインは後から Vercel の「Domains」で差し替え可能（今回は無料サブドメインでOK）。

## B. 静的 / フロントエンド作品を公開する

1. 作品リポジトリを GitHub に push する。
2. Vercel で「Add New… → Project」→ その作品リポジトリを Import。
3. Framework は自動検出（Vite / Next.js / CRA 等）。必要なら Root Directory を指定。
4. Deploy → 発行された URL を控える。
5. その URL を作品追加時の「ライブURL」に設定する:
   ```bash
   npm run portfolio -- add /path/to/your/frontend-app
   # 対話で liveUrl に Vercel の URL を入力
   ```

## 反映の流れ
```
作品を push → (作品側の) Vercel が自動デプロイ → ライブURL確定
        ↓
portfolio add でカタログに登録 → push → (カタログの) Vercel が自動反映
```
