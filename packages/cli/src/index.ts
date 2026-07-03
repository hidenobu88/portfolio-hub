import { addCommand } from "./commands/add.js";
import { addVideoCommand } from "./commands/add-video.js";
import { editCommand } from "./commands/edit.js";
import { listCommand } from "./commands/list.js";
import { listVideosCommand } from "./commands/list-videos.js";
import { removeCommand } from "./commands/remove.js";
import { removeVideoCommand } from "./commands/remove-video.js";
import { closePrompts } from "./lib/prompt.js";

const [, , cmd, arg] = process.argv;

function help(): void {
  console.log(`
Portfolio Hub CLI

【作品（アプリ）】
  portfolio add <folder>        フォルダを解析してカタログに追加
  portfolio list                登録済みの作品を一覧表示
  portfolio edit <slug>         既存作品の情報を編集
  portfolio remove <slug>       作品を削除

【動画（UEFN・ショート動画など）】
  portfolio add-video <url|ファイルパス>   動画を登録（YouTube URLは自動埋め込み／動画ファイルは直接取り込み）
  portfolio list-videos                    登録済みの動画を一覧表示
  portfolio remove-video <slug>             動画を削除

例:
  npm run portfolio -- add ../my-app
  npm run portfolio -- add-video https://www.youtube.com/shorts/xxxxxxxx
  npm run portfolio -- add-video ~/Desktop/my-short.mp4
`);
}

async function main(): Promise<void> {
  switch (cmd) {
    case "add":
      await addCommand(arg);
      break;
    case "list":
      listCommand();
      break;
    case "edit":
      await editCommand(arg);
      break;
    case "remove":
      await removeCommand(arg);
      break;
    case "add-video":
      await addVideoCommand(arg);
      break;
    case "list-videos":
      listVideosCommand();
      break;
    case "remove-video":
      await removeVideoCommand(arg);
      break;
    case undefined:
    case "help":
    case "-h":
    case "--help":
      help();
      break;
    default:
      console.error(`不明なコマンド: ${cmd}\n`);
      help();
      process.exit(1);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => closePrompts());
