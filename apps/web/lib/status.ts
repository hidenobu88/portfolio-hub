import fs from "node:fs";
import path from "node:path";
import type { StatusMap } from "./types";

const statusFile = path.join(process.cwd(), "content", "status.json");

// GitHub Actions が更新する死活情報を読み込む（無ければ空）
export function getStatusMap(): StatusMap {
  try {
    const raw = fs.readFileSync(statusFile, "utf-8");
    return JSON.parse(raw) as StatusMap;
  } catch {
    return {};
  }
}
