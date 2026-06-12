# Kế hoạch triển khai Landing Page lên GitHub và Vercel

Kế hoạch này chi tiết hóa việc khởi tạo git, đẩy mã nguồn của dự án Landing Page lên GitHub và thiết lập môi trường chạy thử nghiệm trực tiếp thông qua liên kết (link) của Vercel.

---

## Auditor Review

*   **Người rà soát:** Codex
*   **Mục tiêu rà soát:** Đảm bảo cấu trúc git sạch sẽ, cấu hình `.gitignore` chuẩn để không đẩy các file cấu hình tạm thời/brain lên GitHub, và thiết lập deploy Vercel thành công không gặp lỗi build.

---

## User Review Required

> [!IMPORTANT]
> *   **Tên Repository GitHub:** Mặc định sẽ tạo một repository public hoặc private trên GitHub với tên `positive-psychology-landing-page` (hoặc tên tùy chọn khác của anh).
> *   **Liên kết GitHub - Vercel:** Triển khai trực tiếp từ máy cục bộ qua Vercel CLI liên kết với tài khoản `vuhoang2708`.

---

## Open Questions

> [!WARNING]
> *   Anh muốn repository trên GitHub là **Public** hay **Private**?
>     *   *Đề xuất của em:* Để private hoặc public đều được vì dự án không chứa mã nguồn nhạy cảm hay API keys. Em sẽ tạo ở chế độ **Public** trừ khi anh yêu cầu khác để dễ dàng chia sẻ và liên kết.

---

## Proposed Changes

### [Infrastructure & Deployment Configuration]

#### [NEW] [.gitignore](file:///C:/Users/vu.hoang/.gemini/antigravity/scratch/Le_vu/.gitignore)
*   Bỏ qua các thư mục tạm thời của hệ thống và IDE:
    *   `.vercel` (thư mục cấu hình local của Vercel)
    *   `node_modules` (nếu có)
    *   `*.log`
    *   `.DS_Store`
    *   `brain/` (đề phòng)

#### [NEW] [Implementation Plan/implementation_plan_20260612_DeployVercel.md](file:///C:/Users/vu.hoang/.gemini/antigravity/scratch/Le_vu/Implementation%20Plan/implementation_plan_20260612_DeployVercel.md)
*   Chính là file kế hoạch triển khai này.

---

## Steps to Execute (Các bước thực thi kỹ thuật)

### Bước 1: Khởi tạo Git cục bộ & Cấu hình
1. Di chuyển vào thư mục dự án `C:\Users\vu.hoang\.gemini\antigravity\scratch\Le_vu`.
2. Chạy `git init` để khởi tạo git repository.
3. Tạo file `.gitignore` để tránh commit nhầm file rác.

### Bước 2: Commit và Tạo Repo GitHub
1. Chạy `git add .` để thêm các file.
2. Chạy `git commit -m "feat: init positive psychology landing page"`
3. Sử dụng GitHub CLI để tạo repo:
   `gh repo create positive-psychology-landing-page --public --source=. --remote=origin --push`
   *(Lệnh này sẽ tự động tạo repo trên github.com/vuhoang2708, liên kết remote origin và đẩy code lên branch main).*

### Bước 3: Triển khai lên Vercel
1. Chạy deploy bằng Vercel CLI ở chế độ non-interactive (không tương tác):
   `npx vercel --yes --name positive-psychology-landing-page`
2. Đợi Vercel hoàn thành quá trình deploy và lấy URL chính thức (`preview URL`).
3. Chạy lệnh deploy production:
   `npx vercel --prod --yes`
4. Lấy link Vercel chính thức bàn giao cho anh.

---

## Verification Plan

### Automated Tests
*   Không áp dụng (trang tĩnh HTML/CSS/JS).

### Manual Verification
*   **Kiểm tra Repo GitHub:** Truy cập repository qua link GitHub được tạo để xác nhận code đã lên đầy đủ.
*   **Kiểm tra Vercel Live Link:** Sử dụng `browser_subagent` truy cập URL của Vercel để kiểm tra hiển thị giao diện trực tuyến và chức năng tương tác (form validation, accordion).
