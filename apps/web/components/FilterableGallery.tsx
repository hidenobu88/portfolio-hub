"use client";

import { useMemo, useState } from "react";
import type { Project, StatusMap } from "@/lib/types";
import { ProjectCard } from "./ProjectCard";
import { SearchBox } from "./SearchBox";
import { TechFilter } from "./TechFilter";

// キーワード検索・技術タグ絞り込みを担うクライアントコンポーネント。
// 並び順（featured先頭→新着順）はサーバー側で確定済みのものを保持する。
export function FilterableGallery({
  projects,
  tags,
  statusMap,
}: {
  projects: Project[];
  tags: string[];
  statusMap: StatusMap;
}) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesText =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      // 選択タグをすべて含む作品に絞り込む（AND）
      const matchesTags =
        selected.length === 0 || selected.every((t) => p.techTags.includes(t));
      return matchesText && matchesTags;
    });
  }, [projects, query, selected]);

  const toggle = (t: string) =>
    setSelected((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]));

  return (
    <section>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold text-white">
          作品一覧 <span className="text-base font-normal text-slate-500">({filtered.length})</span>
        </h2>
        <SearchBox value={query} onChange={setQuery} />
      </div>

      {tags.length > 0 && (
        <div className="mb-6">
          <TechFilter tags={tags} selected={selected} onToggle={toggle} onClear={() => setSelected([])} />
        </div>
      )}

      {filtered.length === 0 ? (
        <p className="glass rounded-2xl p-12 text-center text-slate-500">
          条件に合う作品がありません
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <div key={p.slug} className="animate-fade-in">
              <ProjectCard project={p} state={statusMap[p.slug]?.state} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
