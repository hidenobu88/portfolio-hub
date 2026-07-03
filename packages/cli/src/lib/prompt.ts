import readline from "node:readline";
import { stdin as input, stdout as output } from "node:process";

// readline/promises の question() は パイプ入力（非TTY）だと2問目以降が
// 読めない既知の挙動があるため、行をキューにためる自前実装にする。
// これにより 対話（TTY）／スクリプト（パイプ）の両方で動作する。
let rl: readline.Interface | null = null;
const buffer: string[] = [];
let waiting: ((line: string) => void) | null = null;
let closed = false;

function ensure(): void {
  if (rl) return;
  rl = readline.createInterface({ input, output, terminal: false });
  rl.on("line", (line) => {
    if (waiting) {
      const w = waiting;
      waiting = null;
      w(line);
    } else {
      buffer.push(line);
    }
  });
  rl.on("close", () => {
    closed = true;
    if (waiting) {
      const w = waiting;
      waiting = null;
      w("");
    }
  });
}

function nextLine(): Promise<string> {
  ensure();
  if (buffer.length > 0) return Promise.resolve(buffer.shift() as string);
  if (closed) return Promise.resolve("");
  return new Promise((resolve) => {
    waiting = resolve;
  });
}

export function closePrompts(): void {
  if (rl) {
    rl.close();
    rl = null;
  }
}

export async function ask(question: string, def?: string): Promise<string> {
  const suffix = def ? ` [${def}]` : "";
  output.write(`${question}${suffix}: `);
  const line = (await nextLine()).trim();
  return line || def || "";
}

export async function askYesNo(question: string, def = false): Promise<boolean> {
  const hint = def ? "Y/n" : "y/N";
  const ans = (await ask(`${question} (${hint})`)).toLowerCase();
  if (!ans) return def;
  return ans === "y" || ans === "yes";
}

export async function askChoice<T extends string>(
  question: string,
  choices: readonly T[],
  def: T,
): Promise<T> {
  const ans = (await ask(`${question} (${choices.join(" / ")})`, def)) as T;
  return choices.includes(ans) ? ans : def;
}
