"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { formatContribution, mailtoLink, type Contribution } from "@/lib/contribution";
import { PLACES, getPlace } from "@/lib/places";

const KINDS = ["Đính chính thông tin", "Bổ sung nguồn", "Tư liệu mới", "Ảnh tự chụp"];
const NEW_SUBJECT = "Chủ đề mới";

export function ContributionForm({ email }: { email?: string }) {
  const preset = getPlace(useSearchParams().get("muc") ?? "");
  const [form, setForm] = useState<Contribution>({ kind: KINDS[0], subject: preset?.name ?? NEW_SUBJECT, content: "", source: "" });
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState("");
  const set = (key: keyof Contribution) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setReady(false);
    setStatus("");
  };
  const text = formatContribution(form);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Đã sao chép.");
    } catch {
      setStatus("Trình duyệt không cho sao chép. Hãy chọn văn bản bên dưới rồi sao chép thủ công.");
    }
  }
  function download() {
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "dong-gop-tu-lieu.txt";
    a.click();
    URL.revokeObjectURL(url);
    setStatus("Đã tạo file dong-gop-tu-lieu.txt.");
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); setReady(true); }} className="flex flex-col gap-5 border-t-2 border-vang bg-white p-5 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="dg-loai" className="mb-1 block font-semibold">Loại đóng góp</label>
          <select id="dg-loai" value={form.kind} onChange={set("kind")} className="o-nhap">{KINDS.map((k) => <option key={k}>{k}</option>)}</select>
        </div>
        <div>
          <label htmlFor="dg-muc" className="mb-1 block font-semibold">Mục liên quan</label>
          <select id="dg-muc" value={form.subject} onChange={set("subject")} className="o-nhap">
            <option>{NEW_SUBJECT}</option>
            {PLACES.map((p) => <option key={p.id}>{p.name}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="dg-nd" className="mb-1 block font-semibold">Nội dung</label>
        <textarea id="dg-nd" required rows={5} maxLength={3000} value={form.content} onChange={set("content")} className="o-nhap" />
      </div>
      <div>
        <label htmlFor="dg-nguon" className="mb-1 block font-semibold">Nguồn hoặc quyền sử dụng</label>
        <textarea id="dg-nguon" required rows={3} maxLength={1000} value={form.source} onChange={set("source")} aria-describedby="dg-gy" className="o-nhap" />
        <p id="dg-gy" className="mt-1 text-sm">Ví dụ: tên sách, tác giả, năm, số trang; hoặc ảnh do bạn tự chụp và đồng ý cho dự án sử dụng.</p>
      </div>
      <button type="submit" className="nut nut-do self-start">Soạn bản đóng góp</button>
      {ready && (
        <div className="flex flex-col gap-4 border-t border-muc/20 pt-5">
          <h2 className="text-xl font-semibold text-rung">Bản đóng góp của bạn</h2>
          <pre tabIndex={0} aria-label="Bản đóng góp" className="overflow-x-auto whitespace-pre-wrap bg-kem p-4 font-sans">{text}</pre>
          <div className="flex flex-wrap gap-3">
            {email && <a href={mailtoLink(email, form)} className="nut nut-do">Mở thư gửi nhóm dự án</a>}
            <button type="button" onClick={copy} className="nut nut-vien text-rung">Sao chép</button>
            <button type="button" onClick={download} className="nut nut-vien text-rung">Tải file .txt</button>
          </div>
        </div>
      )}
      <p aria-live="polite">{status}</p>
    </form>
  );
}
