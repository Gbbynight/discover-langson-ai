import { StarAnise } from "@/components/shared/StarAnise";

/** Ô hỏi nhanh: chuyển câu hỏi sang trang trợ lý qua ?q=, chạy được cả khi chưa tải xong JavaScript. */
export function AssistantInvite() {
  return (
    <section className="tren-nen-xanh relative overflow-hidden bg-do text-white" aria-labelledby="tro-ly-td">
      <StarAnise className="absolute -bottom-32 -left-24 w-96 opacity-15" />
      <div className="khung relative grid items-center gap-8 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 id="tro-ly-td" className="tieu-de">Hỏi trợ lý AI Xứ Lạng</h2>
          <p className="mt-3 max-w-xl text-lg leading-relaxed">Trợ lý chỉ dùng tư liệu trong bảo tàng, nêu rõ mục đã dùng và nói thẳng khi chưa có thông tin.</p>
        </div>
        <form action="/tro-ly" className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label htmlFor="hoi-nhanh" className="mb-1 block font-semibold">Câu hỏi của bạn</label>
            <input id="hoi-nhanh" name="q" required maxLength={500} placeholder="Ải Chi Lăng nổi tiếng vì sao?" className="o-nhap text-muc" />
          </div>
          <button type="submit" className="nut nut-vang">Hỏi trợ lý</button>
        </form>
      </div>
    </section>
  );
}
