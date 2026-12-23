import Link from "next/link";
import { PageHeader } from "@/components/shared/PageHeader";
import { VerifyStatus } from "@/components/shared/PlaceCard";
import { Waiting } from "@/components/shared/Waiting";
import { IMAGES } from "@/lib/media";
import { PLACES } from "@/lib/places";

export const metadata = { title: "Nguồn tư liệu và hình ảnh" };

export default function SourcesPage() {
  const verified = PLACES.filter((p) => p.verified).length;
  return (
    <>
      <PageHeader title="Nguồn tư liệu và hình ảnh" intro="Mỗi nội dung và mỗi bức ảnh trong bảo tàng đến từ đâu." />
      <div className="khung flex flex-col gap-16 py-12 md:py-16">
        <section aria-labelledby="tu-lieu-td">
          <h2 id="tu-lieu-td" className="tieu-de text-rung">Tư liệu</h2>
          <p className="mb-5 mt-2 text-lg">Đã kiểm chứng nguồn {verified}/{PLACES.length} mục.</p>
          <ul className="border-t border-muc/25">
            {PLACES.map((p) => (
              <li key={p.id} className="grid gap-1 border-b border-muc/25 py-4 md:grid-cols-[16rem_14rem_1fr] md:gap-6">
                <Link href={`/kham-pha/${p.id}`} className="font-semibold text-rung underline underline-offset-4">{p.name}</Link>
                <VerifyStatus verified={p.verified} />
                <span>{p.sources.length ? p.sources.join("; ") : "Chưa ghi nguồn"}</span>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="anh-td">
          <h2 id="anh-td" className="tieu-de text-rung">Hình ảnh</h2>
          {IMAGES.length ? (
            <>
              <p className="mb-5 mt-2 text-lg">{IMAGES.length} ảnh, lưu trên máy chủ của trang. Ảnh hiển thị được cắt theo khung và giữ nguyên giấy phép của tác giả.</p>
              <ul className="border-t border-muc/25">
                {IMAGES.map((i) => (
                  <li key={i.id} className="grid gap-1 border-b border-muc/25 py-4 md:grid-cols-[1fr_16rem_12rem] md:gap-6">
                    <span>{i.alt}<span className="block text-sm">{i.note && `${i.note} `}Chụp: {i.takenAt}. Tải về: {i.downloadedAt}. {i.changes}.</span></span>
                    <a href={i.sourceUrl} target="_blank" rel="noopener noreferrer" className="lien-ket break-words">{i.author}</a>
                    <a href={i.licenseUrl} target="_blank" rel="noopener noreferrer" className="lien-ket">{i.license}</a>
                  </li>
                ))}
              </ul>
            </>
          ) : <div className="mt-5"><Waiting>Chưa có ảnh nào đủ thông tin về quyền sử dụng.</Waiting></div>}
        </section>
      </div>
    </>
  );
}
