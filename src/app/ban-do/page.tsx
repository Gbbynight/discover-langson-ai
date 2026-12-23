import Link from "next/link";
import { Suspense } from "react";
import { MapFromUrl } from "@/components/map/MapFromUrl";
import { PageHeader } from "@/components/shared/PageHeader";
import { Waiting } from "@/components/shared/Waiting";
import { getSection } from "@/data/sections";
import { LOCATIONS, mapPoints, placesWithoutLocation } from "@/lib/locations";
import { getPlace } from "@/lib/places";

const section = getSection("ban-do");
export const metadata = { title: section.label, description: section.intro };

export default function MapPage() {
  const points = mapPoints();
  const missing = placesWithoutLocation();
  return (
    <>
      <PageHeader title={section.label} intro={section.intro} section={section} />
      <div className="khung flex flex-col gap-16 py-12 md:py-16">
        <section id="ban-do-so" aria-labelledby="ban-do-td">
          <h2 id="ban-do-td" className="tieu-de mb-5 text-rung">Bản đồ số</h2>
          {points.length ? (
            <>
              <Suspense><MapFromUrl points={points} /></Suspense>
              <p className="mt-4 text-sm">
                Vị trí mang tính tham khảo, chưa được nhóm đối chiếu thực địa. Nguồn tọa độ:{" "}
                {LOCATIONS.map((l, i) => (
                  <span key={l.placeId}>{i > 0 && ", "}<a href={l.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">{getPlace(l.placeId)?.name}</a> ({l.source})</span>
                ))}.
              </p>
            </>
          ) : <Waiting>Chưa có tọa độ kèm nguồn cho các điểm trong bảo tàng.</Waiting>}
          {points.length > 0 && missing.length > 0 && (
            <div className="mt-6">
              <h3 className="text-xl font-semibold text-rung">Chưa có vị trí trên bản đồ</h3>
              <ul className="mt-2 flex flex-wrap gap-x-6">
                {missing.map((p) => <li key={p.id}><Link href={`/kham-pha/${p.id}`} className="lien-ket inline-flex min-h-11 items-center">{p.name}</Link></li>)}
              </ul>
            </div>
          )}
        </section>
        <section id="chuyen-di" aria-labelledby="chuyen-di-td">
          <h2 id="chuyen-di-td" className="tieu-de mb-5 text-rung">Thông tin chuyến đi</h2>
          <Waiting>Giờ mở cửa, giá vé và đường đi thay đổi theo thời gian, nhóm chưa có nguồn chính thức nên chưa đăng. Hãy hỏi trực tiếp ban quản lý điểm đến trước khi đi.</Waiting>
        </section>
      </div>
    </>
  );
}
