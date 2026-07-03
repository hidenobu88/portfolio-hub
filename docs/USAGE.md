# Portfolio Hub 利用手順書（USAGE）

このサイトを **初めて触る人でも迷わず使える** ように、準備〜日常運用〜公開までを順番に説明します。
専門用語が出てくる場合は都度かんたんに補足します。

対象読者: このリポジトリのオーナー本人、または引き継いで作業する人。

---

## 目次

1. [このサイトは何か](#1-このサイトは何か)
2. [初回セットアップ（最初の1回だけ）](#2-初回セットアップ最初の1回だけ)
3. [サイトをローカルで確認する](#3-サイトをローカルで確認する)
4. [作品（アプリ）を追加する](#4-作品アプリを追加する)
5. [動画（UEFN・ショート動画）を追加する](#5-動画uefnショート動画を追加する)
6. [プロフィールを編集する](#6-プロフィールを編集する)
7. [作品・動画を編集/削除/非公開にする](#7-作品動画を編集削除非公開にする)
8. [インターネットに公開する（デプロイ）](#8-インターネットに公開するデプロイ)
9. [公開後、内容を更新する](#9-公開後内容を更新する)
10. [困ったときは（トラブルシューティング）](#10-困ったときはトラブルシューティング)
11. [用語集](#11-用語集)

---

## 1. このサイトは何か

自分の作った **アプリ・サイト・UEFN動画** を1か所に集めて、知り合いや採用担当者に
**リンク1つで見てもらう** ためのポートフォリオサイトです。

- サイト本体（一覧ページ）は Vercel という無料サービスで **常にインターネット上に公開**されています。
- 作品や動画を追加したいときは、自分のパソコンから **CLIツール**（後述）というコマンドを実行するだけです。
- 追加すると自動でサイトに反映されます（GitHubに保存 → Vercelが自動で更新）。

```
あなたのパソコン                          インターネット上
 [ portfolio add / add-video コマンド ] → [ 公開サイト（誰でも閲覧可）]
```

---

## 2. 初回セットアップ（最初の1回だけ）

### 2-1. 必要なものを確認する

パソコンのターミナル（Mac の「ターミナル」アプリ）で、以下を1つずつ実行してください。
バージョン番号が表示されれば準備OKです。表示されない場合は [Node.js公式サイト](https://nodejs.org/) から
LTS版をインストールしてください。

```bash
node --version   # 例: v20.12.2 と表示されればOK
npm --version    # 例: 10.5.0 と表示されればOK
git --version    # 例: git version 2.x と表示されればOK
```

### 2-2. このリポジトリの場所に移動する

```bash
cd ~/Desktop/Claude-Code
```

（すでにこのフォルダにいる場合は不要です）

### 2-3. 必要なプログラムをインストールする

```bash
npm install
```

数十秒〜数分かかります。エラーが出ず終われば成功です。

これで準備は完了です。**この章は最初の1回だけ**でOKです（フォルダを移動・削除しない限り再実行不要）。

---

## 3. サイトをローカルで確認する

インターネットに公開する前に、自分のパソコンだけでサイトの見た目を確認できます。

```bash
npm run dev
```

「Ready」のような表示が出たら、ブラウザで次のURLを開いてください。

```
http://localhost:3000
```

- 自己紹介・作品一覧・動画ポートフォリオが表示されます。
- 内容を変更した場合、ブラウザを再読み込み（Cmd+R）すると反映されます。
- 確認が終わったら、ターミナルで `Control + C` キーを押すとサーバーが止まります。

---

## 4. 作品（アプリ）を追加する

### 4-1. 事前準備
1. 作品のフォルダを用意する（GitHubに push 済みが望ましい）。
2. アプリが **常時動くタイプ**（Spring Boot + PostgreSQL 等）の場合は、先に Railway か Render に
   デプロイして「ライブURL」を発行しておく（手順: [docs/deploy-fullstack.md](deploy-fullstack.md)）。
3. 静的サイトやフロントエンドだけの作品は Vercel にデプロイしてURLを発行しておく
   （手順: [docs/deploy-static.md](deploy-static.md)）。
   ※ライブURLがまだ無くても登録は可能です（未完成作品として「スクショのみ」表示にできます）。

### 4-2. コマンドを実行する

```bash
npm run portfolio -- add /path/to/あなたの作品フォルダ
```

例（デスクトップにある `my-app` フォルダの場合）:
```bash
npm run portfolio -- add ~/Desktop/my-app
```

### 4-3. 質問に答える

コマンドを実行すると、いくつか質問が表示されます。**Enterキーだけ押すと `[ ]` 内の初期値が使われます。**

| 質問 | 説明 | 例 |
|---|---|---|
| タイトル | 作品名 | タスク管理アプリ |
| 説明 | 一言紹介文 | チームで使えるカンバン式のタスク管理アプリ |
| slug | URLの識別子（英数字とハイフン） | task-manager |
| カテゴリ | 分類（任意） | Webアプリ |
| GitHub URL | ソースコードのURL（自動検出されることが多い） | https://github.com/... |
| ライブURL | 公開URL（無ければ空のままEnter） | https://xxx.up.railway.app |
| 技術タグ | 使った技術（自動判定される） | React, Spring Boot |
| 表示モード | live=即起動 / detail=詳細経由 / screenshot=画像のみ | live |
| 注目作品にするか | サイト上部に固定表示するか | y または n |
| 公開ステータス | published=公開 / draft=非公開 | published |
| スクショ | ライブURLがあれば自動撮影を提案。無ければ画像パスを指定可（空でスキップ可） | y または n |

最後に「git に commit しますか？」→ `y`、「push もしますか？」で `y` を選ぶと、
**自動でサイトに反映されます**（数十秒〜数分後にVercel側の再ビルドが完了）。

> 📌 迷ったら基本 Enter キーを押すだけで自動判定された値が使われます。

---

## 5. 動画（UEFN・ショート動画）を追加する

UEFN（Fortniteクリエイティブ）で作った動画や、その他のショート動画を掲載します。
**2通りの方法**があり、どちらも `portfolio add-video` に渡す引数を変えるだけです。

| 方法 | 向いているケース | 表示のされ方 |
|---|---|---|
| A. 動画ファイルをそのまま渡す | YouTube等にまだ上げていない、手元の動画をすぐ載せたい | サイト内で `<video>` 再生（ダウンロード不要でその場で再生） |
| B. YouTubeの共有URLを渡す | すでにYouTubeに投稿済み | サイト内に自動で埋め込み再生 |

### 5-A. 動画ファイルをそのまま渡す方法（YouTube不要）

1分程度のショート動画（mp4等）なら、そのままファイルパスを渡すだけで掲載できます。

```bash
npm run portfolio -- add-video "~/Desktop/my-short.mp4"
```

- 対応拡張子: `.mp4` `.webm` `.mov` `.m4v`
- ファイルは自動的に `apps/web/public/videos/` にコピーされ、Gitで管理されます。
- **1ファイル100MB以上はエラーになります**（GitHubの制限のため）。50MB以上でも警告が出ます。
  大きすぎる場合はYouTubeにアップロードしてB方式で登録してください。

### 5-B. YouTubeの共有URLを渡す方法

1. 動画を YouTube（通常の動画 または ショート）に投稿し、共有用のURLをコピーする。
   - 例: `https://www.youtube.com/shorts/xxxxxxxx` や `https://youtu.be/xxxxxxxx`
   - **YouTubeのURLは自動でサイト内に埋め込み再生されます。**
   - TikTok等YouTube以外のURLも登録できますが、その場合はサムネイル画像＋外部リンク表示になります。

```bash
npm run portfolio -- add-video "https://www.youtube.com/shorts/xxxxxxxx"
```

### 5-1. 質問に答える（A・B共通）

| 質問 | 説明 | 例 |
|---|---|---|
| タイトル | 動画タイトル | UEFN アクションマップ プレイ動画 |
| 説明 | 一言紹介文 | 制作したアクションマップの紹介ショート動画 |
| プラットフォーム | UEFN / YouTube / TikTok / その他 | UEFN |
| slug | URLの識別子 | uefn-action-map |
| タグ | カンマ区切り | UEFN, ショート動画 |
| 注目動画にするか | サイト上部に固定表示するか | y または n |
| 公開ステータス | published=公開 / draft=非公開 | published |
| サムネイル画像パス | 任意。TikTok等、埋め込みできない動画の見た目用（空でスキップ可） | ~/Desktop/thumb.png |

最後の commit / push の流れは作品追加（4章）と同じです。

---

## 6. プロフィールを編集する

自己紹介欄は以下のファイルを直接編集します（CLIコマンドはありません）。

```
apps/web/content/profile.json
```

エディタ（VS Code など）で開いて、`name`（名前）・`title`（肩書き）・`bio`（自己紹介文）・
`skills`（スキル一覧）・`github`（GitHubのURL）・`contact.email`（連絡先メール）を書き換えて保存してください。

保存後、`npm run dev` で見た目を確認し、問題なければ Git で commit & push してください。

```bash
git add apps/web/content/profile.json
git commit -m "update profile"
git push
```

---

## 7. 作品・動画を編集/削除/非公開にする

### 一覧を見る
```bash
npm run portfolio -- list          # 作品の一覧
npm run portfolio -- list-videos   # 動画の一覧
```

### 編集する（作品のみ対応。質問形式で再入力）
```bash
npm run portfolio -- edit <slug>
```
`<slug>` は `list` で表示される識別子です（例: `task-manager`）。

> 動画の編集コマンドは未対応です。`apps/web/content/videos/<slug>.json` を直接編集してください。

### 削除する
```bash
npm run portfolio -- remove <slug>         # 作品を削除
npm run portfolio -- remove-video <slug>   # 動画を削除
```

### 一時的に非公開にしたい場合（削除せず隠す）
`apps/web/content/projects/<slug>.json` または `apps/web/content/videos/<slug>.json` を開き、
`"status": "published"` を `"status": "draft"` に書き換えて保存 → commit & push してください。
一覧から消えますが、データは残るのでいつでも `"published"` に戻せます。

---

## 8. インターネットに公開する（デプロイ）

まだ一度も公開していない場合は、以下の順で進めます。

1. **GitHubにpushする**（このリポジトリ全体）
   ```bash
   git init                       # まだgit管理していない場合のみ
   git add .
   git commit -m "initial commit"
   git branch -M main
   git remote add origin <あなたのGitHubリポジトリURL>
   git push -u origin main
   ```
2. **Vercelでカタログサイトを公開**する。詳しい手順は [docs/deploy-static.md](deploy-static.md) のA節。
   - Root Directory に `apps/web` を指定するのが重要なポイントです。
3. 発行された `https://xxxxx.vercel.app` のようなURLが、あなたのポートフォリオサイトの公開URLです。
   このURLを知り合いや採用担当者に共有してください。

フルスタックの作品（Spring Boot等）を公開する場合は [docs/deploy-fullstack.md](deploy-fullstack.md) を参照してください。

---

## 9. 公開後、内容を更新する

一度公開してしまえば、**あとは 4章・5章・6章の操作をして `push` するだけ** です。
GitHubにpushされた変更を Vercel が自動検知し、数十秒〜数分で公開サイトに反映されます。
（Vercelにログインし直したり、再デプロイ操作をする必要はありません。）

---

## 10. 困ったときは（トラブルシューティング）

| 症状 | 原因・対処 |
|---|---|
| `npm install` でエラーが出る | Node.jsのバージョンが古い可能性。`node --version` で v20 以上か確認し、必要なら再インストール |
| `npm run dev` でポートエラー | 別のプロセスが3000番ポートを使用中。ターミナルで `lsof -ti:3000 \| xargs kill` を実行してから再度 `npm run dev` |
| 作品を追加したのにサイトに出ない | `status` が `draft` になっていないか確認。また `git push` まで実行したか確認 |
| ライブURLのアプリが「スリープ」と表示される | 無料ホスティングの仕様で正常です。実際にクリックすると起動に数十秒かかりますが動きます |
| YouTube動画が埋め込まれず、リンクだけ表示される | URLの形式が対応外の可能性。`youtube.com/watch?v=...` `youtube.com/shorts/...` `youtu.be/...` の形式か確認 |
| コマンド実行中に質問が全部飛ばされる | 途中でEnter連打をしていないか確認。1問ずつゆっくり回答してください |
| git push が失敗する（認証エラー等） | GitHubへの接続設定（SSHキーやトークン）を確認。詳しくはGitHub公式ドキュメントを参照 |

---

## 11. 用語集

| 用語 | 意味 |
|---|---|
| リポジトリ | ソースコードやデータをGitで管理する保管場所（フォルダ） |
| CLI | コマンドラインで操作するツール（このプロジェクトでは `portfolio` コマンド） |
| slug | URLの一部に使う識別子。英数字とハイフンのみ（例: `task-manager`） |
| デプロイ | 作ったアプリ・サイトをインターネット上で動く状態にすること |
| ライブURL | 実際にブラウザからアクセスして動作を確認できる公開URL |
| commit | 変更内容をGitの履歴として記録する操作 |
| push | commitした内容をGitHub（クラウド）に送る操作 |
| draft / published | 下書き（非表示）／ 公開（表示） のステータス |
| featured | 「注目」フラグ。サイト上部にピン留め表示される |
| 埋め込み再生 | 動画をサイト内に直接表示して再生できるようにすること（外部サイトへ飛ばない） |
