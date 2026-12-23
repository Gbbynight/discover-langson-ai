import type { Place } from "./places";

export type Question = { placeId: string; clue: string; options: { id: string; name: string }[] };

const BLANK = "……";
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Che tên và bí danh của mục trong phần mô tả, để mô tả không lộ đáp án. */
export function maskName(place: Pick<Place, "name" | "aliases" | "summary">): string {
  const names = [place.name, ...place.aliases, ...place.name.split("–")]
    .map((n) => n.trim().normalize("NFC"))
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);
  return place.summary.normalize("NFC").replace(new RegExp(names.map(escape).join("|"), "giu"), BLANK);
}

function shuffle<T>(items: T[], random: () => number): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Tạo câu đố từ chính dữ liệu bảo tàng, không thêm dữ kiện mới. */
export function makeQuiz(places: Place[], count = 5, random: () => number = Math.random): Question[] {
  return shuffle(places, random).slice(0, count).map((place) => {
    const others = shuffle(places.filter((p) => p.id !== place.id), random).slice(0, 3);
    return {
      placeId: place.id,
      clue: maskName(place),
      options: shuffle([place, ...others], random).map((p) => ({ id: p.id, name: p.name })),
    };
  });
}
