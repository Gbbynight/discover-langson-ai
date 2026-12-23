import Link from "next/link";

/** Hiện khi một chủ đề chưa có tư liệu. Không lấp chỗ trống bằng nội dung chưa kiểm chứng. */
export function Waiting({ children }: { children?: React.ReactNode }) {
  return (
    <div className="max-w-2xl border-l-2 border-vang bg-white/60 px-5 py-4">
      <p className="font-semibold text-rung">Đang chờ tư liệu</p>
      <p className="mt-1">{children ?? "Nhóm chưa có tư liệu đủ nguồn cho chủ đề này nên để trống."}</p>
      <Link href="/dong-gop" className="lien-ket mt-2 inline-block">Đóng góp tư liệu</Link>
    </div>
  );
}
