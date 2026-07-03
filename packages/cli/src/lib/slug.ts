// フォルダ名やタイトルからURLセーフな slug を作る
export function slugify(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\-_]+/g, "-") // 英数以外をハイフンへ
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    || "project";
}

// YYYY-MM-DD の今日の日付
export function today(): string {
  return new Date().toISOString().slice(0, 10);
}
