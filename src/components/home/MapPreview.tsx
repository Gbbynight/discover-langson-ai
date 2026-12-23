import Link from "next/link";
import { MuseumMap } from "@/components/map/MuseumMap";
import { Waiting } from "@/components/shared/Waiting";
import { mapPoints } from "@/lib/locations";

const points = mapPoints();

export function MapPreview() {
  return (
    <section className="bg-kem-dam/60 py-16 md:py-24" aria-labelledby="ban-do-td">
      <div className="khung">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 id="ban-do-td" className="tieu-de text-rung">Bản đồ số Lạng Sơn</h2>
          <Link href="/ban-do" className="lien-ket inline-flex min-h-11 items-center">Mở trang bản đồ</Link>
        </div>
        {points.length ? <MuseumMap points={points} /> : <Waiting>Chưa có tọa độ kèm nguồn cho các điểm trong bảo tàng.</Waiting>}
      </div>
    </section>
  );
}
