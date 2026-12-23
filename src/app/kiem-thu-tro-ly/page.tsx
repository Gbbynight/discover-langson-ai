import { AssistantEval } from "@/components/AssistantEval";
import { PageHeader } from "@/components/shared/PageHeader";
import { EVAL_CASES } from "@/lib/ai-eval";

export const metadata = { title: "Kiểm thử trợ lý AI", robots: { index: false } };

export default function EvalPage() {
  return (
    <>
      <PageHeader title="Kiểm thử trợ lý AI" intro="Dành cho nhóm dự án. Gửi câu hỏi mẫu đến trợ lý thật rồi lưu kết quả làm bằng chứng kiểm thử." />
      <div className="khung py-12 md:py-16">
        <p className="mb-6 max-w-2xl leading-relaxed">Bài kiểm thử gửi {EVAL_CASES.length} câu, mỗi câu cách nhau vài giây để không vượt giới hạn, nên mất khoảng một đến hai phút. Máy chấm phần dẫn nguồn và số liệu. Nhóm vẫn cần đọc từng câu để đánh giá nội dung.</p>
        <AssistantEval />
      </div>
    </>
  );
}
