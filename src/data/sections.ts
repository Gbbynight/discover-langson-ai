/**
 * Khai báo các khu của bảo tàng số: menu chính, menu con và các chủ đề trong mỗi khu.
 * Muốn thêm chủ đề: thêm một phần tử vào `topics`. Menu, trang chủ và trang khu tự cập nhật.
 */
export type Topic = {
  id: string;
  label: string;
  /** Mô tả chủ đề. Không ghi dữ kiện lịch sử ở đây, dữ kiện nằm trong places.json. */
  intro: string;
  /** Loại dữ liệu (category trong places.json) hiển thị ở chủ đề này. */
  categories?: string[];
  /** Địa chỉ riêng, nếu chủ đề không nằm trong trang của khu. */
  href?: string;
};

export type Section = {
  id: string;
  href: string;
  label: string;
  intro: string;
  /** Mã ảnh trong images.json */
  image?: string;
  topics: Topic[];
};

export const SECTIONS: Section[] = [
  {
    id: "kham-pha",
    href: "/kham-pha",
    label: "Khám phá Xứ Lạng",
    intro: "Danh thắng, di tích và những câu chuyện gắn với núi sông xứ Lạng.",
    image: "thung-lung-bac-son",
    topics: [
      { id: "tat-ca", label: "Toàn bộ tư liệu", intro: "Tất cả các mục trong bảo tàng.", href: "/kham-pha" },
      { id: "danh-thang", label: "Danh thắng thiên nhiên", intro: "Núi, hang động và cảnh quan.", categories: ["danh-thang"], href: "/kham-pha?loai=danh-thang" },
      { id: "di-tich", label: "Di tích lịch sử", intro: "Thành cổ, cửa ải và dấu tích xưa.", categories: ["di-tich"], href: "/kham-pha?loai=di-tich" },
      { id: "truyen-thuyet", label: "Truyền thuyết", intro: "Chuyện kể dân gian gắn với địa danh.", categories: ["truyen-thuyet"], href: "/kham-pha?loai=truyen-thuyet" },
    ],
  },
  {
    id: "am-thuc",
    href: "/am-thuc",
    label: "Ẩm thực và sản vật",
    intro: "Món ăn, gia vị và nông sản của Lạng Sơn.",
    image: "qua-hoi-kho",
    topics: [
      { id: "mon-an", label: "Món ăn", intro: "Những món quen thuộc trên mâm cơm và mâm cỗ.", categories: ["am-thuc"] },
      { id: "san-vat", label: "Sản vật", intro: "Nông sản và gia vị của vùng.", categories: ["dac-san"] },
      { id: "cach-lam", label: "Cách làm và người làm nghề", intro: "Công thức, câu chuyện của người nấu và người trồng.", categories: ["cach-lam"] },
      { id: "ocop", label: "OCOP và Đặc sản Xứ Lạng", intro: "Sản phẩm theo số sao, địa phương, ngành hàng và chủ thể sản xuất.", href: "/ocop" },
    ],
  },
  {
    id: "van-hoa",
    href: "/van-hoa",
    label: "Văn hóa và di sản",
    intro: "Lễ hội, không gian văn hóa, di tích và chuyện kể được trao truyền.",
    image: "cho-ky-lua-1896",
    topics: [
      { id: "le-hoi", label: "Lễ hội", intro: "Những ngày hội của cộng đồng.", categories: ["le-hoi"] },
      { id: "khong-gian", label: "Không gian văn hóa", intro: "Nơi gặp gỡ, mua bán và sinh hoạt cộng đồng.", categories: ["van-hoa"] },
      { id: "di-tich", label: "Di tích", intro: "Công trình và địa điểm lịch sử.", categories: ["di-tich"] },
      { id: "chuyen-ke", label: "Truyền thuyết", intro: "Chuyện kể dân gian.", categories: ["truyen-thuyet"] },
      { id: "dan-ca", label: "Dân ca, dân vũ", intro: "Làn điệu, nhạc cụ và điệu múa của các dân tộc.", categories: ["dan-ca"] },
      { id: "trang-phuc", label: "Trang phục và nghề truyền thống", intro: "Vải, hoa văn, dụng cụ và kỹ thuật làm nghề.", categories: ["nghe-truyen-thong"] },
      { id: "nhan-vat", label: "Nhân vật", intro: "Những người gắn với lịch sử và văn hóa xứ Lạng.", categories: ["nhan-vat"] },
    ],
  },
  {
    id: "ban-do",
    href: "/ban-do",
    label: "Bản đồ và du lịch",
    intro: "Tìm vị trí các điểm trong bảo tàng và chuẩn bị cho chuyến đi.",
    image: "nui-phai-ve",
    topics: [
      { id: "ban-do-so", label: "Bản đồ số", intro: "Xem các điểm trên bản đồ." },
      { id: "chuyen-di", label: "Thông tin chuyến đi", intro: "Giờ mở cửa, giá vé, đường đi." },
    ],
  },
  {
    id: "tro-ly",
    href: "/tro-ly",
    label: "Trợ lý AI Xứ Lạng",
    intro: "Hỏi bằng tiếng Việt, nhận câu trả lời kèm tư liệu đã dùng.",
    topics: [
      { id: "hoi-dap", label: "Hỏi đáp", intro: "Đặt câu hỏi cho trợ lý." },
      { id: "cach-hoat-dong", label: "Trợ lý hoạt động thế nào", intro: "Ba bước từ câu hỏi đến câu trả lời." },
    ],
  },
  {
    id: "hoc-tap",
    href: "/hoc-tap",
    label: "Học cùng Xứ Lạng",
    intro: "Đoán tên, lật thẻ và tập kiểm chứng tư liệu như người làm bảo tàng.",
    image: "nui-da-voi-bac-son",
    topics: [
      { id: "doan-ten", label: "Đoán tên qua mô tả", intro: "Đọc mô tả, chọn tên đúng." },
      { id: "the-ghi-nho", label: "Thẻ ghi nhớ", intro: "Lật thẻ để ôn lại." },
      { id: "kiem-chung", label: "Tập kiểm chứng tư liệu", intro: "Các bước tra cứu và ghi nguồn." },
    ],
  },
  {
    id: "gioi-thieu",
    href: "/gioi-thieu",
    label: "Giới thiệu dự án",
    intro: "Mục tiêu, cách làm và nguồn tư liệu của dự án.",
    image: "nhin-tu-thanh-nha-mac",
    topics: [
      { id: "du-an", label: "Về dự án", intro: "Mục tiêu và nguyên tắc." },
      { id: "nguon", label: "Nguồn tư liệu và hình ảnh", intro: "Tình trạng kiểm chứng và quyền sử dụng ảnh.", href: "/nguon-tu-lieu" },
      { id: "dong-gop", label: "Đóng góp tư liệu", intro: "Gửi bổ sung hoặc đính chính.", href: "/dong-gop" },
    ],
  },
];

export function getSection(id: string): Section {
  const section = SECTIONS.find((s) => s.id === id);
  if (!section) throw new Error(`Không có khu "${id}" trong sections.ts`);
  return section;
}

export function topicHref(section: Section, topic: Topic): string {
  return topic.href ?? `${section.href}#${topic.id}`;
}
