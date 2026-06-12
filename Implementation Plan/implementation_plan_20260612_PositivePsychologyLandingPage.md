# Kế hoạch triển khai Landing Page: Chương trình Đào tạo Tâm lý học Tích cực cho Doanh nghiệp

Kế hoạch này chi tiết hóa việc xây dựng một `landing page` (trang đích - trang web đơn tối ưu cho một mục tiêu chuyển đổi duy nhất) để giới thiệu và bán trực tiếp khóa học Tâm lý học tích cực (Positive Psychology) cho Quản lý cấp trung và phòng Nhân sự (HR), dựa trên giáo trình của GS. Martin Seligman.

---

## Auditor Review

*   **Người rà soát:** Codex
*   **Mục tiêu rà soát:** Bảo đảm tính khả thi của giao diện, cấu trúc mã nguồn tối giản, tuân thủ SEO, không sử dụng thư viện cồng kềnh ngoài ý muốn và bám sát trải nghiệm người dùng mục tiêu (HR/Managers).

---

## User Review Required

> [!IMPORTANT]
> **Quy chuẩn thiết kế:** Giao diện sẽ kết hợp phong cách **Corporate** (Chuyên nghiệp: Xanh lam đậm `#1E3A8A`, trắng, xám nhạt) và **Minimalist** (Tối giản: Sử dụng khoảng trắng rộng, typography sắc nét, viền mảnh, hiệu ứng chuyển động nhẹ nhàng).
> **Mục tiêu chuyển đổi:** Biểu mẫu đăng ký khóa học trực tiếp cho doanh nghiệp (điền thông tin công ty, số lượng học viên).

---

## Open Questions

> [!WARNING]
> **Câu hỏi 5 chưa được trả lời rõ ở lượt trước:** Anh muốn em tự biên soạn nội dung giáo trình PERMA mẫu (`mock data` (dữ liệu giả lập)) để anh chỉnh sửa sau, hay anh đã có nội dung chi tiết sẵn sàng?
> *Đề xuất của em:* Em sẽ tự soạn nội dung mẫu rất chi tiết và chuyên nghiệp dựa trên lý thuyết chuẩn của Martin Seligman để trang hiển thị đầy đủ ngay từ bản đầu tiên.

---

## Proposed Changes

Dự án sẽ được xây dựng độc lập trong thư mục `C:\Users\vu.hoang\.gemini\antigravity\scratch\Le_vu` với các file sau:

### [Core Landing Page Components]

#### [NEW] [index.html](file:///C:/Users/vu.hoang/.gemini/antigravity/scratch/Le_vu/index.html)
*   Chứa khung cấu trúc HTML5 chuẩn SEO.
*   **Các phân đoạn chính:**
    1.  `Hero Section` (Khu vực đầu trang): Tiêu đề định vị giá trị, nút CTA đăng ký.
    2.  `Problem/Pain Points` (Nỗi đau): Nêu bật thực trạng stress, mất kết nối, kiệt sức văn phòng.
    3.  `Solution (PERMA model)` (Giải pháp): Giới thiệu khoa học hạnh phúc của Martin Seligman.
    4.  `Syllabus Section` (Lộ trình học): Thiết kế dạng thẻ Accordion hoặc Tab để hiển thị 5 module PERMA.
    5.  `Registration Form` (Biểu mẫu đăng ký): Form điền thông tin đăng ký cho nhóm/doanh nghiệp.
    6.  `Footer` (Chân trang): Bản quyền và thông tin liên hệ.

#### [NEW] [index.css](file:///C:/Users/vu.hoang/.gemini/antigravity/scratch/Le_vu/index.css)
*   Thiết kế hệ thống biến màu sắc (CSS Variables) để dễ tùy chỉnh.
*   Hỗ trợ `responsive layout` (bố cục thích ứng trên mọi thiết bị: Desktop, Tablet, Mobile).
*   Sử dụng font chữ hiện đại (Inter từ Google Fonts).
*   Thêm hiệu ứng `hover` (di chuột) và các micro-animations (hiệu ứng chuyển động vi mô) mượt mà cho các nút bấm và thẻ thông tin.

#### [NEW] [index.js](file:///C:/Users/vu.hoang/.gemini/antigravity/scratch/Le_vu/index.js)
*   Xử lý logic cuộn trang mượt mà (smooth scroll) khi click nút CTA.
*   Kiểm tra tính hợp lệ của dữ liệu đầu vào (Form validation) trước khi gửi.
*   Xử lý đóng/mở các mục lộ trình học (Accordion logic).

---

## Verification Plan

### Automated Tests
*   Không có công cụ test tự động cồng kềnh. Kiểm tra chất lượng code thông qua việc mở trực tiếp bằng trình duyệt và rà soát lỗi trên Console.

### Manual Verification
*   **Kiểm thử giao diện:** Sử dụng `browser-subagent` để chụp ảnh màn hình giao diện Desktop và Mobile để xác thực thiết kế đạt chuẩn Premium.
*   **Kiểm thử chức năng:** Kiểm tra biểu mẫu đăng ký, đảm bảo khi nhập thiếu trường bắt buộc sẽ báo lỗi đỏ trực quan.
