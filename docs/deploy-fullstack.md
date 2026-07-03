# デプロイ手順（フルスタック作品 / Spring Boot + PostgreSQL）

Java / Spring Boot + PostgreSQL のようなフルスタックアプリは、JVMサーバーとDBを常時稼働させる必要があります。
無料枠で使える **Railway**（推奨）または **Render** に、GitHub連携でデプロイします。
**初回だけ手動接続**すれば、以降は git push で自動再デプロイされます。

> 無料枠はスリープ（コールドスタート）や月間稼働上限があります。カタログ側の死活監視＋スクショfallbackで、採用担当者が壊れた画面を踏まないようにしています（[SPEC.md](../SPEC.md) §6.3）。

---

## Railway の場合（推奨）

1. [railway.app](https://railway.app) に GitHub で無料サインアップ。
2. 「New Project → Deploy from GitHub repo」で作品リポジトリを選択。
3. **PostgreSQL を追加**: プロジェクト内「New → Database → PostgreSQL」。
   - 追加すると `DATABASE_URL` 等の接続情報が環境変数として自動注入される。
4. **アプリ側の環境変数**を設定（Variables タブ）:
   - Spring Boot 例:
     - `SPRING_DATASOURCE_URL` = `${{Postgres.DATABASE_URL}}`（Railwayの参照記法）
     - `SPRING_DATASOURCE_USERNAME` / `SPRING_DATASOURCE_PASSWORD`
   - ポートは `PORT` 環境変数に合わせる（`server.port=${PORT}`）。
5. ビルド方法:
   - リポジトリに `Dockerfile` があればそれを使用（推奨・確実）。
   - 無ければ Nixpacks が Java を自動検出（`pom.xml` / `build.gradle`）。
6. Deploy 完了後、「Settings → Networking → Generate Domain」で公開URLを発行。
7. その URL を控える。

## Render の場合

1. [render.com](https://render.com) に GitHub でサインアップ。
2. 「New → PostgreSQL」で無料DBを作成し、Internal/External の接続URLを控える。
3. 「New → Web Service」で作品リポジトリを接続。
   - Environment: Docker（`Dockerfile`）または Native（Javaビルドコマンドを指定）。
   - 環境変数に DB接続情報を設定。
4. Deploy 完了後、発行された `https://<name>.onrender.com` を控える。

---

## カタログへの登録

発行された公開URLを「ライブURL」に設定して登録します:

```bash
npm run portfolio -- add /path/to/your/springboot-app
# 対話で:
#   - liveUrl   → Railway/Render の公開URL
#   - displayMode → live（自動起動）
#   - スクショ  → ライブURLから自動撮影
```

以降、作品を GitHub に push すると Railway/Render が自動再デプロイし、
カタログの死活監視（30分ごと）がステータスバッジを更新します。

---

## 秘匿情報の注意
- DBパスワードやAPIキーは **各PaaSの環境変数**に設定し、リポジトリにコミットしないこと。
- カタログ（このリポジトリ）には、アプリのソースや `.env` を一切含めない（メタ情報＋スクショ＋リンクのみ）。
