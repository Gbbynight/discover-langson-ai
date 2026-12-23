import { Suspense } from "react";
import { ContributionForm } from "@/components/ContributionForm";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata = { title: "Đóng góp tư liệu" };

export default function ContributePage() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || undefined;
  return (
    <>
      <PageHeader title="Đóng góp tư liệu" intro="Mỗi bức ảnh tự chụp, mỗi trang tư liệu có nguồn đều giúp bảo tàng đầy đủ và chính xác hơn." />
      <div className="khung grid gap-10 py-12 md:py-16 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        <Suspense><ContributionForm email={email} /></Suspense>
        <aside className="flex flex-col gap-4 leading-relaxed">
          <h2 className="text-2xl font-semibold text-rung">Trước khi gửi</h2>
          <p>{email
            ? "Trang web chỉ soạn nội dung, không lưu lại. Bạn xem trước rồi gửi bằng ứng dụng thư của mình."
            : "Trang web chỉ soạn nội dung, chưa có hộp thư nhận trực tuyến. Bạn sao chép hoặc tải về, rồi đưa cho thầy cô hoặc thành viên của nhóm."}</p>
          <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-do">
            <li>Chỉ gửi ảnh do bạn chụp hoặc được tác giả cho phép.</li>
            <li>Hỏi ý kiến người có mặt trong ảnh.</li>
            <li>Không ghi số điện thoại, địa chỉ nhà hay thông tin riêng tư.</li>
          </ul>
          <p>Nhóm sẽ kiểm chứng trước khi đưa vào bảo tàng.</p>
        </aside>
      </div>
    </>
  );
}
