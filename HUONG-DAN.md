# English Comeback 90 Days · Hướng dẫn cài đặt

Thời gian cài: khoảng 15 phút. Gồm 3 bước: tạo Google Sheet nhận dữ liệu, đưa app lên mạng, rồi cài app lên điện thoại.

## Trong thư mục có gì

| File | Dùng để |
|---|---|
| `index.html` | Toàn bộ giao diện và logic của app |
| `data.js` | Bài học Day 01–90: ngữ pháp, 460 từ có IPA, đoạn văn, câu hỏi luyện nói |
| `ox3000.js` | 2.698 từ Oxford 3000 (A1–B2) lấy từ file PDF bạn gửi, dùng cho Flashcard |
| `manifest.webmanifest`, `sw.js`, `icon-*.png`, `icon.svg` | Để cài lên màn hình điện thoại (PWA) và mở được khi mất mạng |
| `apps-script/Code.gs` | Code Google Apps Script để lưu tiến độ vào Google Sheets |

## Bước 1. Tạo Google Sheet đồng bộ

1. Vào Google Sheets, tạo bảng tính mới, đặt tên ví dụ `English Comeback 90 - Tiến độ`.
2. Menu **Tiện ích mở rộng › Apps Script** (Extensions › Apps Script).
3. Xoá code mẫu, dán toàn bộ nội dung file `apps-script/Code.gs`, bấm **Lưu**.
4. (Không bắt buộc) Muốn chỉ người có mã mới dùng được: sửa dòng `const TEAM_CODE = '';` thành ví dụ `const TEAM_CODE = 'sales2027';`.
5. Chọn hàm **setup** ở thanh trên, bấm **Chạy**. Lần đầu Google sẽ hỏi quyền, chọn tài khoản của bạn › Nâng cao › Cho phép. Bảng tính sẽ có 3 sheet: `Dashboard`, `Users`, `Log`.
6. Bấm **Triển khai › Triển khai mới** (Deploy › New deployment), loại **Ứng dụng web** (Web app):
   - Thực thi dưới dạng (Execute as): **Tôi** (Me)
   - Người có quyền truy cập (Who has access): **Bất kỳ ai** (Anyone)
7. Bấm Triển khai, sao chép **URL ứng dụng web** (dạng `https://script.google.com/macros/s/…/exec`).

Khi sửa code Apps Script sau này: Triển khai › Quản lý triển khai › sửa › Phiên bản mới, để giữ nguyên link.

## Bước 2. Đưa app lên mạng (miễn phí)

Cách dễ nhất, không cần biết code:

1. Vào **app.netlify.com/drop** (đăng nhập bằng Google hoặc email).
2. Kéo cả thư mục `english-comeback-90` (thư mục chứa `index.html`) thả vào trang.
3. Netlify cho bạn một link `https://ten-ngau-nhien.netlify.app`. Có thể đổi tên trong Site settings.

Cách khác: GitHub Pages (tạo repo, tải các file lên, bật Pages trong Settings) hoặc Cloudflare Pages. Bắt buộc là link **https** thì micro và chế độ cài app mới hoạt động.

## Bước 3. Cài lên điện thoại

- **iPhone (Safari):** mở link › nút Chia sẻ › **Thêm vào MH chính**.
- **Android (Chrome):** mở link › menu ⋮ › **Cài đặt ứng dụng** / **Thêm vào màn hình chính**.

Mở app, nhập tên, dán link Web App ở Bước 1 (hoặc vào mục **Cá nhân** để dán sau). Bấm **Đồng bộ ngay** để kiểm tra.

## Chia sẻ cho người khác

Gửi link Netlify cho đồng nghiệp hoặc bạn bè. Mỗi người nhập **tên riêng** và **cùng link Web App** (và mã nhóm nếu có). Tất cả tiến độ về chung một Google Sheet:

- `Dashboard`: bảng xếp theo số ngày hoàn thành, phút học, chuỗi ngày, và số phần học 7 ngày qua.
- `Users`: mỗi người một dòng. Các cột State 1–6 (đã ẩn) là dữ liệu để đồng bộ giữa điện thoại và máy tính, đừng sửa tay.
- `Log`: mỗi phần học xong là một dòng (giờ, người, ngày, phần, điểm). Có thể làm Pivot Table để theo dõi.

Trong app, mục **Cá nhân › Xem bảng nhóm** hiện bảng tiến độ của cả nhóm.

Lưu ý riêng tư: ai có link Web App (và mã nhóm) đều xem được bảng tiến độ của nhóm. Dữ liệu chỉ gồm tên, tiến độ, điểm, không có email hay mật khẩu.

## Mỗi ngày học gì (khoảng 40 phút, chia nhỏ được)

| Phần | Phút | Làm gì |
|---|---|---|
| Từ vựng | 8 | 6 từ công sở có IPA giọng Mỹ, nghe từ và câu ví dụ, bấm micro để chấm phát âm, link Cambridge |
| Ngữ pháp | 8 | Tóm gọn bằng tiếng Việt, công thức, 3 ví dụ có nghe, mẹo tránh lỗi, câu đố nhanh |
| Nghe & chép | 10 | Nghe đoạn văn (chậm/bình thường, tô sáng từng câu), bấm từ để tra, chép chính tả có chấm điểm |
| Luyện nói | 10 | Shadowing 5 câu có chấm % khớp, trả lời 2 câu hỏi có câu mẫu |
| Ôn tập | 6 | Lật thẻ từ của 1, 3, 7 ngày trước |

Ngày 7, 14, 21… 84 là ngày ôn tập cả tuần; Day 90 là tổng kết. Mục **Flashcard** dùng lặp lại ngắt quãng (1, 3, 7, 14, 30 ngày) cho từ của khoá và Oxford 3000 theo cấp A1–B2 và chủ đề.

## Lộ trình

- **Day 01–30 · Nền móng (A2):** to be, hiện tại đơn/tiếp diễn, quá khứ, tương lai, so sánh, mạo từ, giới từ, can/should/must. Chủ đề: giới thiệu, lịch làm việc, văn phòng, đơn hàng, khiếu nại.
- **Day 31–60 · Tăng tốc (B1):** hiện tại hoàn thành, điều kiện 0–1–2, bị động, gerund/to V, mệnh đề quan hệ, câu hỏi gián tiếp, phrasal verbs. Chủ đề: họp, thuyết trình, gọi điện, bán hàng, hội chợ.
- **Day 61–90 · Chuyên nghiệp & TOEIC (B1+/B2):** quá khứ hoàn thành, điều kiện 3 và hỗn hợp, tường thuật, đảo ngữ, giả định, từ loại và bẫy TOEIC Part 5, email trang trọng, ngôn ngữ thuyết phục.

## Lưu ý kỹ thuật

- Giọng đọc dùng giọng có sẵn trên máy (ưu tiên Anh–Mỹ). iPhone: Cài đặt › Trợ năng › Nội dung được đọc › Giọng nói › English (US) để tải thêm giọng hay hơn (ví dụ Samantha, Ava).
- Chấm phát âm dùng nhận dạng giọng nói của trình duyệt: Chrome trên Android/máy tính, Safari trên iPhone. Cần cho phép micro. Điểm là % số từ máy nhận đúng, dùng để luyện tập, không phải điểm chuẩn.
- Không có mạng vẫn học được; tiến độ sẽ đồng bộ khi có mạng và bấm Đồng bộ ngay.
- Bản xem trước trên Claude chạy trong khung an toàn nên **không dùng được micro và không gửi được dữ liệu sang Google Sheets**. Bản cài theo Bước 2 thì dùng được đầy đủ.
