import Link from "next/link";
import { PageHeader } from "@/components/shared/PageHeader";
import { getSection } from "@/data/sections";

const section = getSection("gioi-thieu");
export const metadata = { title: section.label, description: section.intro };

export default function AboutPage() {
  return (
    <>
      <PageHeader title={section.label} intro="Số hóa di sản – Lan tỏa bản sắc – Kết nối tương lai" section={section} />
      <div className="khung grid gap-x-16 gap-y-12 py-12 md:py-16 lg:grid-cols-2">
        <section id="du-an">
          <h2 className="tieu-de text-rung">Về dự án</h2>
          <p className="mt-4 text-lg leading-relaxed">Discover Lạng Sơn AI là bảo tàng số mở về văn hóa, lịch sử, thiên nhiên, ẩm thực và di sản tỉnh Lạng Sơn. Người xem có thể đọc tư liệu, xem bản đồ, học qua trò chơi và hỏi trợ lý AI.</p>
          <p className="mt-4 leading-relaxed">Đây là sản phẩm của nhóm học sinh dự thi Zenius National Championship 2026–2027, Bảng A (AI Innovation).</p>
        </section>
        <section>
          <h2 className="tieu-de text-rung">Nguyên tắc nội dung</h2>
          <ul className="mt-4 flex list-disc flex-col gap-3 pl-5 leading-relaxed marker:text-do">
            <li>Mỗi mục có nhãn cho biết đã kiểm chứng nguồn hay chưa.</li>
            <li>Chủ đề chưa có tư liệu thì để trống và nói rõ, không lấp bằng nội dung phỏng đoán.</li>
            <li>Ảnh phải đúng đối tượng, ghi tác giả, giấy phép và trang nguồn.</li>
            <li>Trợ lý AI chỉ trả lời dựa trên dữ liệu của bảo tàng và nêu mục đã dùng.</li>
          </ul>
        </section>
        <section>
          <h2 className="tieu-de text-rung">Công nghệ</h2>
          <p className="mt-4 leading-relaxed">Trang web dùng Next.js, React và Tailwind CSS. Trợ lý dùng mô hình Google Gemini, gọi từ máy chủ. Bản đồ dùng Leaflet và dữ liệu nền OpenStreetMap; khi xem bản đồ, trình duyệt của bạn tải hình nền từ máy chủ OpenStreetMap.</p>
          <p className="mt-4 leading-relaxed">Nhóm có dùng công cụ AI trong quá trình xây dựng và khai báo việc đó trong hồ sơ dự thi.</p>
        </section>
        <section>
          <h2 className="tieu-de text-rung">Cùng xây dựng bảo tàng</h2>
          <p className="mt-4 leading-relaxed">Dự án cần ảnh tự chụp, tài liệu có nguồn và ý kiến đính chính từ thầy cô, gia đình và những người am hiểu xứ Lạng.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/dong-gop" className="nut nut-do">Đóng góp tư liệu</Link>
            <Link href="/nguon-tu-lieu" className="nut nut-vien text-rung">Xem nguồn tư liệu</Link>
          </div>
        </section>
      </div>
    </>
  );
}
