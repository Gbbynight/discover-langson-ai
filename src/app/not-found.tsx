import Link from "next/link";
import { PageHeader } from "@/components/shared/PageHeader";

export default function NotFound() {
  return (
    <>
      <PageHeader title="Không tìm thấy trang này" intro="Địa chỉ có thể đã đổi hoặc gõ nhầm." />
      <div className="khung flex flex-wrap gap-3 py-14">
        <Link href="/kham-pha" className="nut nut-do">Xem toàn bộ tư liệu</Link>
        <Link href="/" className="nut nut-vien text-rung">Về trang chủ</Link>
      </div>
    </>
  );
}
