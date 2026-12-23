import type { Place } from "./places";

/** Bỏ dấu tiếng Việt, đổi về chữ thường: "Động Tam Thanh" -> "dong tam thanh". */
export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Những từ quá phổ biến, không giúp phân biệt địa điểm.
const STOP_WORDS = new Set(
  "la gi o dau nao the nhu co khong va cua cho toi minh ban hay ke ve mot nhung cac duoc bi thi ma lang son xu".split(" "),
);

export function tokenize(text: string): string[] {
  return normalize(text).split(" ").filter((w) => w.length > 1 && !STOP_WORDS.has(w));
}

/**
 * Tìm các mục liên quan đến câu hỏi (thuật toán đếm từ trùng, có trọng số).
 * - Trùng nguyên cụm tên/bí danh: +10
 * - Mỗi từ trùng trong tên/bí danh: +3, trong thẻ: +2, trong mô tả: +1
 */
export function searchPlaces<T extends Place>(question: string, places: T[], limit = 3): { place: T; score: number }[] {
  const q = normalize(question);
  const words = tokenize(question);
  if (words.length === 0) return [];

  const scored = places.map((place) => {
    let score = 0;
    const names = [place.name, ...place.aliases].map(normalize);
    for (const n of names) if (n.length > 2 && q.includes(n)) score += 10;
    const nameWords = new Set(names.flatMap((n) => n.split(" ")));
    const tagWords = new Set(place.tags.flatMap((t) => tokenize(t)));
    const textWords = new Set(tokenize(`${place.summary} ${place.details}`));
    for (const w of words) {
      if (nameWords.has(w)) score += 3;
      if (tagWords.has(w)) score += 2;
      if (textWords.has(w)) score += 1;
    }
    return { place, score };
  });

  return scored
    .filter((s) => s.score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
