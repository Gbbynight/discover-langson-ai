import { Suspense } from "react";
import { ChatBox } from "@/components/ChatBox";
import { PageHeader } from "@/components/shared/PageHeader";
import { getSection } from "@/data/sections";

const section = getSection("tro-ly");
export const metadata = { title: section.label, description: section.intro };

const STEPS = [
  { title: "Tìm tư liệu", text: "Hệ thống tìm trong dữ liệu của bảo tàng tối đa ba mục liên quan đến câu hỏi." },
  { title: "Dặn AI", text: "AI chỉ được dùng các mục vừa tìm thấy, không thêm năm tháng, số liệu hay tên người." },
  { title: "Trả lời kèm nguồn", text: "AI đánh số mục đã dẫn. Hệ thống bỏ mã nguồn không có thật và cảnh báo con số không thấy trong tư liệu." },
];

export default function AssistantPage() {
  return (
    <>
      <PageHeader title={section.label} intro={section.intro} section={section} />
      <div className="khung grid gap-12 py-12 md:py-16 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        <section id="hoi-dap" aria-labelledby="hoi-dap-td" className="min-w-0">
          <h2 id="hoi-dap-td" className="tieu-de text-rung">Bạn muốn biết điều gì?</h2>
          <p className="mb-5 mt-2">Không nhập thông tin cá nhân (họ tên, số điện thoại, địa chỉ). Câu hỏi không được lưu lại.</p>
          <Suspense>
            <ChatBox />
          </Suspense>
        </section>
        <section id="cach-hoat-dong" aria-labelledby="cach-td">
          <h2 id="cach-td" className="text-2xl font-semibold text-rung">Trợ lý hoạt động thế nào</h2>
          <ol className="mt-5 flex flex-col gap-6">
            {STEPS.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2.5rem_1fr]">
                <span className="font-serif text-3xl leading-none text-do" aria-hidden="true">{i + 1}</span>
                <div><h3 className="text-lg font-semibold">{s.title}</h3><p className="mt-1">{s.text}</p></div>
              </li>
            ))}
          </ol>
          <p className="mt-6 border-t border-muc/20 pt-4">AI vẫn có thể sai. Hãy đối chiếu với nguồn chính thức trước khi dùng cho bài học.</p>
        </section>
      </div>
    </>
  );
}
