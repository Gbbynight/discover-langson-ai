import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORY_LABEL, PLACES, getPlace } from "@/lib/places";

export function generateStaticParams() {
  return PLACES.map((p) => ({ id: p.id }));
}

export default async function PlacePage({ params }: { params: Promise<{ id: string }> }) {
  const place = getPlace((await params).id);
  if (!place) notFound();
  return (
    <article className="flex flex-col gap-3 rounded-2xl bg-white p-6 shadow-sm">
      <Link href="/kham-pha" className="text-sm text-nui underline">← Quay lại danh sách</Link>
      <span className="text-xs font-semibold uppercase text-hoi">{CATEGORY_LABEL[place.category] ?? place.category}</span>
      <h1 className="text-2xl font-bold text-nui-dam">{place.name}</h1>
      <p className="font-medium">{place.summary}</p>
      <p>{place.details}</p>
      <section className="rounded-xl bg-nen p-3 text-sm">
        <h2 className="font-semibold">Nguồn</h2>
        {place.sources.length ? (
          <ul className="list-disc pl-5">{place.sources.map((s) => <li key={s}>{s}</li>)}</ul>
        ) : (
          <p>Chưa ghi nguồn. Nội dung cần được nhóm kiểm chứng.</p>
        )}
      </section>
      <Link href={`/tro-ly?q=${encodeURIComponent(`Kể cho mình về ${place.name}`)}`} className="w-fit rounded-xl bg-hoi px-4 py-2.5 font-semibold text-white">
        Hỏi trợ lý AI về mục này
      </Link>
    </article>
  );
}
