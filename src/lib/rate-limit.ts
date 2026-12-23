/**
 * Giới hạn số câu hỏi mỗi phút theo địa chỉ IP, để tránh bị gọi AI liên tục làm hết hạn mức miễn phí.
 * Lưu trong bộ nhớ nên chỉ có tác dụng tương đối trên Vercel (mỗi máy chủ đếm riêng).
 */
const hits = new Map<string, number[]>();

export function allow(key: string, limit = 10, windowMs = 60_000, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return true;
}
