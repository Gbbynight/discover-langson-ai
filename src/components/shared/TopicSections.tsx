import type { Section } from "@/data/sections";
import { PLACES } from "@/lib/places";
import { PlaceCard } from "./PlaceCard";
import { Waiting } from "./Waiting";

/** Hiển thị lần lượt các chủ đề của một khu, lấy mục theo loại dữ liệu. */
export function TopicSections({ section }: { section: Section }) {
  return (
    <div className="khung flex flex-col gap-16 py-14 md:py-20">
      {section.topics.filter((t) => !t.href).map((topic) => {
        const items = PLACES.filter((p) => topic.categories?.includes(p.category));
        return (
          <section key={topic.id} id={topic.id} aria-labelledby={`${topic.id}-td`}>
            <h2 id={`${topic.id}-td`} className="tieu-de text-rung">{topic.label}</h2>
            <p className="mb-6 mt-2 text-lg">{topic.intro}</p>
            {items.length ? (
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((p) => <li key={p.id}><PlaceCard place={p} /></li>)}
              </ul>
            ) : <Waiting />}
          </section>
        );
      })}
    </div>
  );
}
