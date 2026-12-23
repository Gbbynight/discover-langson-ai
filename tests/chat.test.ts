import { describe, expect, it, vi } from "vitest";
import { handleChat } from "@/lib/chat";
import { buildSystemPrompt } from "@/lib/prompt";
import { PLACES } from "@/lib/places";
import { allow } from "@/lib/rate-limit";

const okFetch = (text: string) =>
  vi.fn(async () => new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text }] } }] }), { status: 200 })) as unknown as typeof fetch;

describe("handleChat", () => {
  it("từ chối câu hỏi rỗng hoặc quá dài", async () => {
    const r1 = await handleChat({ message: "  " }, { apiKey: "k", model: "m", fetchFn: okFetch("x") });
    const r2 = await handleChat({ message: "a".repeat(501) }, { apiKey: "k", model: "m", fetchFn: okFetch("x") });
    expect(r1.ok || r1.status).toBe(400);
    expect(r2.ok || r2.status).toBe(400);
  });

  it("chưa có khóa AI: báo rõ, không gọi AI, không bịa câu trả lời", async () => {
    const f = okFetch("bịa");
    const r = await handleChat({ message: "Chi Lăng" }, { apiKey: undefined, model: "m", fetchFn: f });
    expect(r).toMatchObject({ ok: false, status: 503, code: "AI_NOT_CONFIGURED" });
    expect(f).not.toHaveBeenCalled();
  });

  it("gửi dữ liệu liên quan cho AI, khóa nằm ở header, trả về kèm nguồn", async () => {
    const f = okFetch("Ải Chi Lăng là… [ai-chi-lang]");
    const r = await handleChat({ message: "Ải Chi Lăng nổi tiếng vì sao?" }, { apiKey: "SECRET", model: "gemini-test", fetchFn: f });
    expect(r).toMatchObject({ ok: true, answer: "Ải Chi Lăng là… [1]" });
    if (r.ok) expect(r.sources[0]?.id).toBe("ai-chi-lang");
    const [url, init] = (f as unknown as { mock: { calls: [string, RequestInit][] } }).mock.calls[0];
    expect(url).toContain("gemini-test");
    expect(url).not.toContain("SECRET");
    expect((init.headers as Record<string, string>)["x-goog-api-key"]).toBe("SECRET");
    expect(String(init.body)).toContain("Liễu Thăng");
  });

  it("AI lỗi: báo lỗi rõ ràng", async () => {
    const f = vi.fn(async () => new Response("err", { status: 500 })) as unknown as typeof fetch;
    const r = await handleChat({ message: "Mẫu Sơn" }, { apiKey: "k", model: "m", fetchFn: f });
    expect(r).toMatchObject({ ok: false, code: "AI_ERROR" });
  });

  it("mô hình AI bị ngừng (404): chỉ rõ cần đổi AI_MODEL", async () => {
    const f = vi.fn(async () => new Response("not found", { status: 404 })) as unknown as typeof fetch;
    const r = await handleChat({ message: "Mẫu Sơn" }, { apiKey: "k", model: "m", fetchFn: f });
    expect(r).toMatchObject({ ok: false, code: "AI_MODEL_NOT_FOUND" });
  });
});

describe("buildSystemPrompt", () => {
  it("không có dữ liệu thì nói rõ, mục chưa kiểm chứng được đánh dấu", () => {
    expect(buildSystemPrompt([])).toContain("Không tìm thấy mục nào");
    expect(buildSystemPrompt([PLACES[0]])).toContain("chưa được kiểm chứng");
  });
});

describe("rate limit", () => {
  it("chặn khi vượt số lần trong 1 phút", () => {
    const t = 1_000_000;
    for (let i = 0; i < 3; i++) expect(allow("ip-test", 3, 60_000, t)).toBe(true);
    expect(allow("ip-test", 3, 60_000, t)).toBe(false);
    expect(allow("ip-test", 3, 60_000, t + 61_000)).toBe(true);
  });
});
