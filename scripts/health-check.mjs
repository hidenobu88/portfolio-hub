// 各作品の liveUrl を ping し、apps/web/content/status.json を更新する。
// GitHub Actions（cron）から実行される。Node 20+ の fetch を利用（依存なし）。
import fs from "node:fs";
import path from "node:path";

const projectsDir = path.join(process.cwd(), "apps", "web", "content", "projects");
const statusFile = path.join(process.cwd(), "apps", "web", "content", "status.json");

const SLOW_MS = 8000; // これより遅い応答はコールドスタート＝スリープ扱い
const TIMEOUT_MS = 60000; // これを超えたら停止扱い

async function checkUrl(url) {
  const started = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { method: "GET", redirect: "follow", signal: controller.signal });
    const elapsed = Date.now() - started;
    // 2xx、または 3xx/4xx（認証やリダイレクト）でも「到達=稼働」とみなす
    if (res.ok || (res.status >= 300 && res.status < 500)) {
      return elapsed > SLOW_MS ? "sleeping" : "up";
    }
    return "down";
  } catch {
    return "down";
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const files = fs.existsSync(projectsDir)
    ? fs.readdirSync(projectsDir).filter((f) => f.endsWith(".json"))
    : [];

  const status = {};
  for (const f of files) {
    const p = JSON.parse(fs.readFileSync(path.join(projectsDir, f), "utf-8"));
    if (p.status !== "published" || !p.liveUrl) continue;
    const state = await checkUrl(p.liveUrl);
    status[p.slug] = { state, checkedAt: new Date().toISOString() };
    console.log(`${p.slug}: ${state} (${p.liveUrl})`);
  }

  fs.writeFileSync(statusFile, `${JSON.stringify(status, null, 2)}\n`);
  console.log(`\n更新: ${statusFile}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
