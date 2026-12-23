import Link from "next/link";
import { StarAnise } from "@/components/shared/StarAnise";

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="flex items-center gap-3" aria-label="Discover Lạng Sơn AI, về trang chủ">
      <StarAnise className="size-11 shrink-0 text-vang" />
      <span className="font-serif text-lg font-semibold leading-tight tracking-wide sm:text-xl">DISCOVER LẠNG SƠN AI</span>
    </Link>
  );
}
