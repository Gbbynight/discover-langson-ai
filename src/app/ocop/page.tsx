import { OcopBrowser } from "@/components/ocop/OcopBrowser";
import { PageHeader } from "@/components/shared/PageHeader";
import { PlaceCard } from "@/components/shared/PlaceCard";
import { Waiting } from "@/components/shared/Waiting";
import { OCOP_PRODUCTS, PRODUCER_LABEL, SECTOR_LABEL } from "@/lib/ocop";
import { PLACES } from "@/lib/places";

export const metadata = {
  title: "OCOP và Đặc sản Xứ Lạng",
  description: "Danh mục sản phẩm OCOP và đặc sản Lạng Sơn theo số sao, địa phương, ngành hàng và chủ thể sản xuất.",
};

export default function OcopPage() {
  const specialties = PLACES.filter((p) => p.category === "dac-san");
  return (
    <>
      <PageHeader title="OCOP và Đặc sản Xứ Lạng" intro="Sản phẩm theo số sao, địa phương, ngành hàng và chủ thể sản xuất." />
      <div className="khung flex flex-col gap-16 py-12 md:py-16">
        <section id="san-pham" aria-labelledby="san-pham-td">
          <h2 id="san-pham-td" className="tieu-de mb-5 text-rung">Sản phẩm OCOP</h2>
          {OCOP_PRODUCTS.length ? <OcopBrowser items={OCOP_PRODUCTS} /> : (
            <Waiting>Danh mục chỉ đăng sản phẩm có quyết định công nhận và giấy chứng nhận còn đối chiếu được. Nhóm đang chuẩn bị dữ liệu.</Waiting>
          )}
        </section>
        <section id="phan-loai" aria-labelledby="phan-loai-td">
          <h2 id="phan-loai-td" className="tieu-de text-rung">Cách phân loại</h2>
          <dl className="mt-6 grid gap-x-12 gap-y-8 md:grid-cols-2">
            <div className="border-t border-muc/25 pt-4">
              <dt className="font-serif text-xl font-semibold text-rung">Số sao</dt>
              <dd className="mt-2 leading-relaxed">Hạng 3 sao và 4 sao do Ủy ban nhân dân cấp tỉnh công nhận, hạng 5 sao do Bộ Nông nghiệp và Môi trường công nhận. Giấy chứng nhận có thời hạn 36 tháng.</dd>
            </div>
            <div className="border-t border-muc/25 pt-4">
              <dt className="font-serif text-xl font-semibold text-rung">Địa phương</dt>
              <dd className="mt-2 leading-relaxed">Ghi theo tên xã, phường hiện nay. Tên huyện cũ được ghi kèm khi cần đối chiếu với tài liệu trước đây.</dd>
            </div>
            <div className="border-t border-muc/25 pt-4">
              <dt className="font-serif text-xl font-semibold text-rung">Ngành hàng</dt>
              <dd className="mt-2"><ul className="list-disc pl-5 leading-relaxed marker:text-do">{Object.values(SECTOR_LABEL).map((l) => <li key={l}>{l}</li>)}</ul></dd>
            </div>
            <div className="border-t border-muc/25 pt-4">
              <dt className="font-serif text-xl font-semibold text-rung">Chủ thể sản xuất</dt>
              <dd className="mt-2"><ul className="list-disc pl-5 leading-relaxed marker:text-do">{Object.values(PRODUCER_LABEL).map((l) => <li key={l}>{l}</li>)}</ul></dd>
            </div>
          </dl>
          <p className="mt-6 text-sm">Nguồn: <a className="underline" target="_blank" rel="noopener noreferrer" href="https://luatvietnam.vn/thuong-mai/quyet-dinh-26-2026-qd-ttg-tieu-chi-va-quy-trinh-danh-gia-san-pham-moi-xa-435671-d1.html">Quyết định 26/2026/QĐ-TTg</a> về bộ tiêu chí và quy trình đánh giá, phân hạng sản phẩm OCOP.</p>
        </section>
        <section id="dac-san" aria-labelledby="dac-san-td">
          <h2 id="dac-san-td" className="tieu-de mb-2 text-rung">Đặc sản Xứ Lạng</h2>
          <p className="mb-6 text-lg">Nông sản và gia vị của vùng, không đồng nghĩa với việc đã được công nhận OCOP.</p>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{specialties.map((p) => <li key={p.id}><PlaceCard place={p} /></li>)}</ul>
        </section>
      </div>
    </>
  );
}
