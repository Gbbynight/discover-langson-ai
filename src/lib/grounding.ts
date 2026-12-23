/**
 * Kiểm tra câu trả lời của AI so với tư liệu.
 * AI được dặn ghi mã mục trong ngoặc vuông, ví dụ [ai-chi-lang], sau mỗi ý.
 */

/** Đổi mã mục thành số thứ tự [1], [2]… và bỏ các mã không nằm trong tư liệu đã đưa cho AI. */
export function cleanCitations(answer: string, allowedIds: string[]): { text: string; cited: string[] } {
  const cited: string[] = [];
  const text = answer
    .replace(/\s*\[([^\[\]]+)\]/g, (whole, inner: string) => {
      const ids = inner.split(/[,;]/).map((s) => s.trim());
      // Ngoặc vuông không phải mã mục (ví dụ "[sic]") thì giữ nguyên.
      if (!ids.every((id) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(id))) return whole;
      const marks = ids.filter((id) => allowedIds.includes(id)).map((id) => {
        if (!cited.includes(id)) cited.push(id);
        return `[${cited.indexOf(id) + 1}]`;
      });
      return marks.length ? ` ${marks.join("")}` : "";
    })
    .trim();
  return { text, cited };
}

const numbersIn = (text: string) => (text.match(/\d+(?:[.,]\d+)*/g) ?? []).map((n) => n.replace(/[.,]/g, ""));

/** Các con số từ hai chữ số trở lên có trong câu trả lời mà không có trong tư liệu. */
export function unsupportedNumbers(answer: string, context: string): string[] {
  const known = new Set(numbersIn(context));
  const withoutMarks = answer.replace(/\[\d+\]/g, "");
  return [...new Set(numbersIn(withoutMarks).filter((n) => n.length > 1 && !known.has(n)))];
}
