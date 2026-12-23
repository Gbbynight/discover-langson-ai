import Link from "next/link";
import { getSection, topicHref } from "@/data/sections";

export function LearnInvite() {
  const section = getSection("hoc-tap");
  return (
    <section className="khung py-16 md:py-24" aria-labelledby="hoc-td">
      <h2 id="hoc-td" className="tieu-de text-rung">{section.label}</h2>
      <p className="mt-3 max-w-2xl text-lg">{section.intro}</p>
      <ul className="mt-8 grid border-t border-muc/25 md:grid-cols-3 md:gap-8">
        {section.topics.map((t) => (
          <li key={t.id} className="border-b border-muc/25 md:border-b-0">
            <Link href={topicHref(section, t)} className="group block py-6">
              <span className="font-serif text-2xl font-semibold text-rung group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{t.label}</span>
              <span className="mt-2 block">{t.intro}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
