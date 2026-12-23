export type Contribution = { kind: string; subject: string; content: string; source: string };

/** Soạn nội dung đóng góp thành văn bản để người dùng tự gửi. Trang web không lưu và không gửi thay. */
export function formatContribution(c: Contribution): string {
  return [
    "ĐÓNG GÓP TƯ LIỆU – DISCOVER LẠNG SƠN AI",
    `Loại đóng góp: ${c.kind}`,
    `Mục liên quan: ${c.subject}`,
    "",
    "Nội dung:",
    c.content.trim(),
    "",
    "Nguồn hoặc quyền sử dụng:",
    c.source.trim(),
  ].join("\n");
}

export function mailtoLink(email: string, c: Contribution): string {
  return `mailto:${email}?subject=${encodeURIComponent(`Đóng góp tư liệu: ${c.subject}`)}&body=${encodeURIComponent(formatContribution(c))}`;
}
