# VectorSpace – Thinking-Based Learning Platform & AI Tutor

**BUILD FOR UNDERSTANDING · TEACH HOW TO THINK · EMPOWER INDEPENDENT LEARNING.**

VectorSpace là nền tảng học tập Đại số tuyến tính theo triết lý **Vấn đề → Câu hỏi → Tư duy → Khám phá → Kiến thức → Vận dụng**, bảo toàn nguyên vẹn **13 bài giảng** và **130 bài tập trắc nghiệm** gốc, kết hợp **KaTeX**, mô phỏng trực quan **2D/3D Oxyz** và **AI Tutor nổi kéo thả có nhận biết ngữ cảnh + RAG**.

---

## 1. Cách chạy dự án & Cấu hình AI Tutor (Bảo mật API Key)

Yêu cầu: **Node.js >= 18** (không cần cài thêm gói `npm` ngoài — server dùng hoàn toàn thư viện chuẩn của Node.js).

### Bước 1: Cấu hình biến môi trường (`.env`)
1. Sao chép file mẫu `.env.example` thành `.env` ngay trong thư mục `VectorSpace/`:
   ```powershell
   Copy-Item .env.example .env
   ```
2. Mở `.env` và điền API key của bạn (key chỉ nằm phía server, **không bao giờ** lộ ở frontend và đã được loại khỏi Git qua `.gitignore`):
   ```env
   PORT=8765
   AI_PROVIDER=gemini
   AI_API_KEY=your_real_api_key_here
   AI_MODEL=gemini-2.5-flash
   ```
   - Hỗ trợ đổi nhà cung cấp linh hoạt: `gemini` (Google Gemini), `openai` (OpenAI), hoặc `custom` + `AI_BASE_URL` (OpenRouter, Groq, DeepSeek, Ollama…).

### Bước 2: Khởi chạy máy chủ
```powershell
cd D:\WebProgramming\bai-tap-lon\VectorSpace
npm start
```
Sau đó mở trình duyệt tại: **http://localhost:8765/index.html**

> **Lưu ý khi chưa có `AI_API_KEY` hoặc mở thẳng `web/index.html`:** Nền tảng vẫn chạy đầy đủ 13 bài giảng tư duy, KaTeX, 2D/3D Lab, bài tập và phân quyền. AI Tutor sẽ thông báo rõ trạng thái chưa kết nối LLM và chuyển sang **Chế độ Tra cứu Giáo trình Offline (RAG cục bộ)** — hoàn toàn minh bạch, không giả lập phản hồi AI tạo sinh.

---

## 2. Cấu trúc học tập Tư duy 7 phần (A–G) trên toàn bộ 13 chương

Mỗi chương học trên `lesson-view.html` được tổ chức theo trình tự sư phạm:
- **Phần A – Khởi động tư duy (Think First):** Câu hỏi vấn đề thực tế + 3 câu gợi mở + ô nhập suy nghĩ tự lưu + nút *Gợi ý*, *Tôi đã có câu trả lời*, *Khám phá lời giải*.
- **Phần B – Học cách suy nghĩ (Thinking Process):** Bộ bước suy luận trực quan hiện từng bước trước khi vào công thức.
- **Phần C – Kiến thức trọng tâm (Core Knowledge):** Bảo toàn 100% nội dung giáo trình gốc (`study-data.js`), công thức **KaTeX**, điều kiện áp dụng, bảng giải thích từng ký hiệu, phân tách rõ *Cần ghi nhớ* và *Bản chất cần hiểu*.
- **Phần D – Khám phá ví dụ (Guided Examples):** Ví dụ mở từng bước có giải thích *"Tại sao làm bước này?"*, kiểm chứng kết quả và chỉ ra lỗi sai thường gặp.
- **Phần E – Liên hệ thực tế & Mô phỏng 2D/3D:** Ứng dụng thực tế trong AI, ML, Computer Vision, Đồ họa 3D, Robotics + hướng dẫn quan sát mô phỏng 4 điểm + 13 mô hình 2D & 24 mô hình 3D.
- **Phần F – Tự kiểm tra tư duy (5 mức độ):** Nhận biết → Giải thích → Phân tích → Vận dụng → Tư duy mở rộng với phản hồi giảng dạy giải thích bản chất.
- **Phần G – Tổng kết & Sơ đồ kiến thức:** Sơ đồ mạch khái niệm, công thức cần nhớ, lỗi thường gặp và cầu nối sang chương tiếp theo.

---

## 3. Tài khoản mẫu theo vai trò

| Vai trò | Email đăng nhập | Mật khẩu mặc định |
|---|---|---|
| **Sinh viên** | `minhanh@example.com` | `VectorSpace123` |
| **Giảng viên** | `thaovy@example.com` | `VectorSpace123` |
| **Quản trị viên** | `admin@example.com` | `VectorSpace123` |

---

## 4. Cấu trúc mã nguồn

- `server/index.js`: Máy chủ HTTP tĩnh + REST API `/api/ai/health`, `/api/ai/chat` (giới hạn tốc độ theo IP, timeout, bảo mật API key qua `.env`).
- `server/rag.js`: Bộ lập chỉ mục và truy xuất **RAG (TF-IDF + ưu tiên ngữ cảnh chương đang học)** trực tiếp từ 13 chương giáo trình gốc và nội dung tư duy.
- `server/ai-provider.js`: Tầng gọi mô hình AI đa nhà cung cấp (`gemini`, `openai`, `custom`) với prompt sư phạm riêng cho 4 chế độ (`socratic`, `qa`, `eli5`, `practice`) và quy tắc chống bịa trích dẫn.
- `web/thinking-data.js`: Dữ liệu sư phạm tư duy 7 phần (A–G) cho đủ 13 chương (`course-1` → `course-13`).
- `web/math-render.js`: Trình dựng công thức toán **KaTeX** và bộ phân tích Markdown an toàn (chống XSS).
- `web/ai-tutor.js` & `web/ai-tutor.css`: Nút robot tròn nổi **kéo thả tự do** (Mouse + Touch, lưu vị trí `localStorage`, phân biệt drag/click), tự nhận ngữ cảnh chương & phần đang đọc, 4 chế độ giảng dạy, duy trì hội thoại.
- `web/study-data.js`, `web/study-enrichment.js`, `web/study.js`, `web/study.css`: Giáo trình gốc 13 chương & 130 câu trắc nghiệm + điều kiện mở khóa kép (20 phút & 100% nội dung) + giao diện học tư duy.
- `web/vs-store.js`, `web/shared.js`, `web/features.js`, `web/app.js`, `web/visual-2d.js`, `web/lab-3d.js`: Toàn bộ hệ thống 4 vai trò, chấm bài ảnh, tiến độ 2 cột và trực quan hóa 2D/3D.
