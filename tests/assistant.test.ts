import { afterEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/chat/route";
import { GET } from "@/app/api/trang-thai/route";
import { DEFAULT_MODEL, readAiConfig } from "@/lib/ai-config";
import { EVAL_CASES, judge } from "@/lib/ai-eval";
import { handleChat, NO_DATA_ANSWER, type ChatDeps } from "@/lib/chat";
import { cleanCitations, unsupportedNumbers } from "@/lib/grounding";
import { KNOWLEDGE } from "@/lib/knowledge";
import { searchPlaces } from "@/lib/search";

const KEY = "KHOA-BI-MAT-123";
const reply = (text: string, extra = {}) => new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text }] }, ...extra }] }));
const errorReply = (status: number, reason = "") =>
  new Response(JSON.stringify({ error: { code: status, message: `lỗi gốc của Google ${KEY}`, details: [{ reason }] } }), { status });
const ask = (respond: (url: string, init: RequestInit) => Response | Promise<Response>, extra: Partial<ChatDeps> = {}, message = "Ải Chi Lăng nổi tiếng vì sao?") => {
  const fetchFn = vi.fn(respond);
  return handleChat({ message }, { apiKey: KEY, model: "chinh", fetchFn: fetchFn as unknown as typeof fetch, ...extra }).then((result) => ({ result, fetchFn }));
};

describe("lỗi dịch vụ AI", () => {
  it.each([
    [400, "API_KEY_INVALID", "AI_KEY_INVALID"],
    [401, "", "AI_KEY_INVALID"],
    [403, "", "AI_KEY_INVALID"],
    [402, "", "AI_QUOTA"],
    [429, "", "AI_QUOTA"],
    [404, "", "AI_MODEL_NOT_FOUND"],
    [503, "", "AI_OVERLOADED"],
    [400, "KHAC", "AI_ERROR"],
    [500, "", "AI_ERROR"],
  ])("HTTP %i %s → %s, không lộ khóa và lỗi gốc", async (status, reason, code) => {
    const { result } = await ask(() => errorReply(status, reason));
    expect(result).toMatchObject({ ok: false, code });
    expect(JSON.stringify(result)).not.toContain(KEY);
    expect(JSON.stringify(result)).not.toContain("lỗi gốc");
  });

  it("khóa chỉ có khoảng trắng coi như chưa cấu hình", async () => {
    const { result, fetchFn } = await ask(() => reply("x"), { apiKey: "  " });
    expect(result).toMatchObject({ code: "AI_NOT_CONFIGURED" });
    expect(fetchFn).not.toHaveBeenCalled();
  });

  it("mất kết nối và quá giờ là hai lỗi khác nhau", async () => {
    const lost = await ask(() => Promise.reject(new TypeError("fetch failed")));
    expect(lost.result).toMatchObject({ code: "AI_NETWORK" });
    const slow = await ask((_, init) => new Promise((_, reject) => init.signal!.addEventListener("abort", () => reject(init.signal!.reason))), { timeoutMs: 20 });
    expect(slow.result).toMatchObject({ code: "AI_TIMEOUT", status: 504 });
  });

  it("bị chặn vì an toàn, trả về rỗng, trả về không phải JSON", async () => {
    expect((await ask(() => new Response(JSON.stringify({ promptFeedback: { blockReason: "SAFETY" } })))).result).toMatchObject({ code: "AI_BLOCKED" });
    expect((await ask(() => new Response("{}"))).result).toMatchObject({ code: "AI_EMPTY" });
    expect((await ask(() => new Response("<html>"))).result).toMatchObject({ ok: false });
  });
});

describe("mô hình dự phòng", () => {
  it.each([404, 503])("mô hình chính lỗi %i thì thử mô hình tiếp theo", async (status) => {
    const { result, fetchFn } = await ask((url) => (url.includes("/chinh:") ? errorReply(status) : reply("Trả lời [ai-chi-lang]")), { fallbackModels: ["du-phong"] });
    expect(result).toMatchObject({ ok: true, model: "du-phong" });
    expect(fetchFn).toHaveBeenCalledTimes(2);
  });
  it("hết hạn mức hoặc sai khóa thì dừng, không thử mô hình khác", async () => {
    for (const status of [429, 403]) expect((await ask(() => errorReply(status), { fallbackModels: ["du-phong"] })).fetchFn).toHaveBeenCalledTimes(1);
  });
  it("mọi mô hình đều hỏng thì báo lỗi của mô hình chính", async () => {
    const { result } = await ask((url) => errorReply(url.includes("/chinh:") ? 404 : 503), { fallbackModels: ["du-phong"] });
    expect(result).toMatchObject({ code: "AI_MODEL_NOT_FOUND", detail: { model: "chinh" } });
  });
  it("AI_MODEL ghi đè mô hình mặc định, để trống thì dùng mặc định", () => {
    expect(readAiConfig({ AI_MODEL: " gemini-x " })).toMatchObject({ model: "gemini-x", modelSource: "AI_MODEL" });
    expect(readAiConfig({ AI_MODEL: "" })).toMatchObject({ model: DEFAULT_MODEL, modelSource: "mac-dinh" });
  });
});

describe("dẫn nguồn", () => {
  it("đánh số mã có thật, bỏ mã AI tự nghĩ ra, giữ ngoặc vuông thường", () => {
    expect(cleanCitations("Ý một [b-1]. Ý hai [a-1, b-1]. Ý ba [khong-co]. [Sic!]", ["a-1", "b-1"])).toEqual({
      text: "Ý một [1]. Ý hai [2][1]. Ý ba. [Sic!]",
      cited: ["b-1", "a-1"],
    });
  });
  it("chỉ mục được dẫn mới là nguồn, mục còn lại là liên quan", async () => {
    const { result } = await ask(() => reply("Vịt nhồi lá mắc mật [vit-quay-mac-mat]"), {}, "vịt quay và khâu nhục");
    if (!result.ok) throw new Error(result.code);
    expect(result.sources).toEqual([{ id: "vit-quay-mac-mat", name: "Vịt quay lá mắc mật", verified: false, href: "/kham-pha/vit-quay-mac-mat" }]);
    expect(result.related.map((r) => r.id)).toContain("khau-nhuc");
  });
  it("phát hiện con số không có trong tư liệu", async () => {
    expect(unsupportedNumbers("Cao 1500 m [1], năm 1428, có 3 cửa", "trên 1.500 m, năm 1427")).toEqual(["1428"]);
    const { result } = await ask(() => reply("Chiến thắng năm 1427, có 90000 quân [ai-chi-lang]"));
    expect(result).toMatchObject({ unsupportedNumbers: ["90000"] });
  });
  it("không có tư liệu thì không gọi AI", async () => {
    const { result, fetchFn } = await ask(() => reply("Paris"), {}, "Thủ đô của Pháp là gì?");
    expect(result).toMatchObject({ ok: true, answer: NO_DATA_ANSWER, sources: [], model: null });
    expect(fetchFn).not.toHaveBeenCalled();
  });
});

describe("bộ câu hỏi kiểm thử", () => {
  it("bước tìm tư liệu đưa đúng mục cho AI", () => {
    for (const c of EVAL_CASES) {
      const ids = searchPlaces(c.question, KNOWLEDGE).map((s) => s.place.id);
      if (c.expectedId) expect(ids, c.question).toContain(c.expectedId);
      if (c.kind === "ngoai-du-lieu") expect(ids, c.question).toEqual([]);
    }
  });
  it("máy chấm bắt được lỗi", () => {
    const base = { answer: "Có [1]", sources: [{ id: "ai-chi-lang" }], unsupportedNumbers: [], model: "m" };
    expect(judge(EVAL_CASES[0], base)).toEqual([]);
    expect(judge(EVAL_CASES[0], { ...base, sources: [] })).toHaveLength(1);
    expect(judge(EVAL_CASES[0], { ...base, answer: "Quy tắc: 1…" })).toHaveLength(1);
    expect(judge(EVAL_CASES[0], { ...base, unsupportedNumbers: ["1428"] })).toHaveLength(1);
  });
});

describe("cổng API", () => {
  afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });
  const post = (headers: Record<string, string>, body = '{"message":"Ải Chi Lăng"}') => POST(new Request("http://trang.vn/api/chat", { method: "POST", headers: { host: "trang.vn", ...headers }, body }));

  it("chặn trang khác, kể cả Origin sai định dạng", async () => {
    expect((await post({ origin: "https://khac.vn", "x-forwarded-for": "1.1.1.1" })).status).toBe(403);
    expect((await post({ origin: "null", "x-forwarded-for": "1.1.1.1" })).status).toBe(403);
  });
  it("nhật ký và phản hồi lỗi không chứa khóa, câu hỏi", async () => {
    vi.stubEnv("GEMINI_API_KEY", KEY);
    vi.stubGlobal("fetch", async () => errorReply(429));
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const res = await post({ "x-forwarded-for": "2.2.2.2" });
    const seen = JSON.stringify(log.mock.calls) + (await res.text());
    expect(seen).toContain("AI_QUOTA");
    expect(seen).not.toContain(KEY);
    expect(seen).not.toContain("Chi Lăng");
  });
  it("trang tình trạng cho biết có khóa nhưng không trả khóa", async () => {
    vi.stubEnv("GEMINI_API_KEY", KEY);
    vi.stubEnv("AI_MODEL", "gemini-cu");
    const text = await GET().text();
    expect(JSON.parse(text)).toMatchObject({ aiConfigured: true, model: "gemini-cu", modelSource: "AI_MODEL" });
    expect(text).not.toContain(KEY);
  });
});
