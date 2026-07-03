import fs from "node:fs";
import path from "node:path";

// README.md から タイトル(先頭の # 見出し) と 説明(最初の本文行) を抽出
export function readReadme(folder: string): { title?: string; description?: string } {
  const candidates = ["README.md", "readme.md", "Readme.md", "README.MD"];
  for (const c of candidates) {
    const p = path.join(folder, c);
    if (!fs.existsSync(p)) continue;
    const lines = fs.readFileSync(p, "utf-8").split(/\r?\n/);
    let title: string | undefined;
    let description: string | undefined;
    for (const raw of lines) {
      const t = raw.trim();
      if (!title) {
        const m = t.match(/^#\s+(.+)/);
        if (m) title = m[1].trim();
        continue;
      }
      // タイトルの後、最初の意味のある本文行を説明に
      if (!description && t && !t.startsWith("#") && !t.startsWith("![") && !t.startsWith("<") && !t.startsWith("---")) {
        description = t.replace(/[*_`]/g, "");
        break;
      }
    }
    return { title, description };
  }
  return {};
}

// package.json から name/description と依存名一覧を抽出
export function readPackageJson(folder: string): { name?: string; description?: string; deps: string[] } {
  const p = path.join(folder, "package.json");
  if (!fs.existsSync(p)) return { deps: [] };
  try {
    const pkg = JSON.parse(fs.readFileSync(p, "utf-8"));
    const deps = [
      ...Object.keys(pkg.dependencies || {}),
      ...Object.keys(pkg.devDependencies || {}),
    ];
    return { name: pkg.name, description: pkg.description, deps };
  } catch {
    return { deps: [] };
  }
}

// pom.xml から Spring Boot / PostgreSQL の利用有無を判定
export function readPomXml(folder: string): { hasSpringBoot: boolean; hasPostgres: boolean; hasJava: boolean } {
  const p = path.join(folder, "pom.xml");
  if (!fs.existsSync(p)) return { hasSpringBoot: false, hasPostgres: false, hasJava: false };
  const xml = fs.readFileSync(p, "utf-8");
  return {
    hasSpringBoot: /spring-boot/i.test(xml),
    hasPostgres: /postgresql/i.test(xml),
    hasJava: true,
  };
}
