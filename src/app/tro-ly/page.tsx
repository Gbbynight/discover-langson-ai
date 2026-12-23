import { Suspense } from "react";
import { ChatBox } from "@/components/ChatBox";

export const metadata = { title: "Trợ lý AI – Discover Lang Son AI" };

export default function AssistantPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold text-nui-dam">Hỏi trợ lý AI</h1>
      <p className="text-sm text-muc/70">Không nhập thông tin cá nhân (họ tên, số điện thoại, địa chỉ). Câu hỏi không được lưu lại.</p>
      <Suspense>
        <ChatBox />
      </Suspense>
    </div>
  );
}
