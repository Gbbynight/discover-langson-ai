import Link from "next/link";
import { FlashCards } from "@/components/learn/FlashCards";
import { NameQuiz } from "@/components/learn/NameQuiz";
import { PageHeader } from "@/components/shared/PageHeader";
import { getSection } from "@/data/sections";
import { PLACES } from "@/lib/places";

const section = getSection("hoc-tap");
export const metadata = { title: section.label, description: section.intro };

const STEPS = [
  { title: "Chọn một mục và tách từng thông tin", text: "Gạch chân mỗi năm tháng, tên người, tên đất và con số. Mỗi thông tin cần được tra riêng." },
  { title: "Tìm ít nhất hai nguồn độc lập", text: "Ưu tiên cơ quan quản lý di sản, sách địa chí, bảo tàng và báo chính thống. Hai bài chép của nhau chỉ tính là một nguồn." },
  { title: "Ghi nguồn đầy đủ", text: "Ghi tên tác giả hoặc cơ quan, tên tài liệu, năm, số trang hoặc đường dẫn và ngày xem." },
  { title: "Nguồn nói khác nhau thì ghi lại cả hai", text: "Hỏi thầy cô hoặc cán bộ văn hóa. Chưa chắc chắn thì giữ nhãn chưa kiểm chứng." },
];

export default function LearnPage() {
  const unverified = PLACES.filter((p) => !p.verified).length;
  return (
    <>
      <PageHeader title={section.label} intro={section.intro} section={section} />
      <div className="khung flex flex-col gap-16 py-12 md:py-16">
        {unverified > 0 && (
          <p className="border-l-2 border-do pl-4">Trò chơi và thẻ lấy từ dữ liệu của bảo tàng, trong đó {unverified}/{PLACES.length} mục chưa kiểm chứng nguồn. Hãy đối chiếu trước khi đưa vào bài học.</p>
        )}
        <section id="doan-ten" aria-labelledby="doan-ten-td">
          <h2 id="doan-ten-td" className="tieu-de mb-5 text-rung">Đoán tên qua mô tả</h2>
          <NameQuiz />
        </section>
        <section id="the-ghi-nho" aria-labelledby="the-td">
          <h2 id="the-td" className="tieu-de mb-5 text-rung">Thẻ ghi nhớ</h2>
          <FlashCards />
        </section>
        <section id="kiem-chung" aria-labelledby="kiem-chung-td">
          <h2 id="kiem-chung-td" className="tieu-de text-rung">Tập kiểm chứng tư liệu</h2>
          <ol className="mt-6 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {STEPS.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[3rem_1fr] border-t border-muc/25 pt-5">
                <span className="font-serif text-3xl leading-none text-do" aria-hidden="true">{i + 1}</span>
                <div><h3 className="text-xl font-semibold text-rung">{s.title}</h3><p className="mt-1 leading-relaxed">{s.text}</p></div>
              </li>
            ))}
          </ol>
          <Link href="/dong-gop" className="nut nut-do mt-8">Gửi kết quả kiểm chứng</Link>
        </section>
      </div>
    </>
  );
}
