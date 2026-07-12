# TÓM TẮT DỰ ÁN LÀY CỎ — bàn giao phiên làm việc

> Đưa file này cho Claude ở phiên mới để tiếp tục ngay. Thư mục làm việc: `C:\Users\T\Desktop\Claude\Lc`

## Game là gì
Web game "Lày cỏ" — trò chơi dân gian Tày, Nùng (Cao Bằng). React + Vite + Tailwind, mobile-first 380px, PWA. Luật, giao diện, 2 chế độ ra tay ("Đoán ngón" / "Hô số" — hỏi 2 câu lần lượt tại cùng vị trí), que đũa, hiệp/trận, pắt mạ / thồng sinh / pạc pản: xem `.claude` instructions của project (knowledge source "Lc") — đã làm ĐÚNG và ĐỦ Giai đoạn 1 + 2.

## Đã hoàn thành ✅
- **Game đầy đủ**: chơi với máy (AI Dễ random + interface `AiPlayer` chờ mức Khó), 11 test logic pass (`npm run test:game`).
- **Online 2 người qua mã phòng**: server Node + Socket.io (`server/index.js`), lựa chọn giữ kín ở server, reconnect bằng key, test bot pass (`server/test-online.mjs`, chạy với `LC_FAST=1`).
- **Đã DEPLOY công khai: https://lay-co.onrender.com** (Render free, tự ngủ khi vắng người ~15p, thức dậy ~50s).
- **Đăng nhập Google + Facebook** qua Firebase Auth — đã chạy thật. Config trong `lay-co/src/auth/firebase.js`.
- **Trang Privacy Policy**: https://lay-co.onrender.com/privacy (bắt buộc cho FB/CH Play).
- Trang Luật chơi, khẩu ngữ trong `lay-co/src/game/calls.js`, cài đặt lưu localStorage.
- Cửa sổ "Lc Server" bằng PowerShell WinForms (`lc_server.ps1`) — bật/tắt/reset server cổng **8686** (5000 bị FSTEP chiếm). `lc_server.py` (tkinter) không dùng nữa vì máy không có Python thật.
- **Bản Facebook Instant Games (Zero Permissions, SDK v8.0)**: build tách riêng đã xong, đóng gói `lay-co-instant.zip` (~0,1 MB) sẵn sàng upload. Chi tiết & các bước nộp: `huong-dan-instant-games.md`.

## Tài khoản & ID quan trọng
- Google/Firebase: **imyournpc@gmail.com**, project Firebase **`lay-co`** (Google + Facebook provider đã Enabled, authorized domains có `lay-co.onrender.com`).
- Facebook app "Lay co": **App ID 1900129903964266** (use case Facebook Login; OAuth redirect `https://lay-co.firebaseapp.com/__/auth/handler` đã khai). Tài khoản Meta for Developers đã đăng ký.
- Facebook app "Lày cỏ" (**Instant Games**, app THỨ 2): **App ID 1586405876152426** (use case "Ra mắt trò chơi tức thì"). Đã upload bundle `lay-co-instant.zip` (phiên bản 1), đưa vào giai đoạn **Đang thử nghiệm** và CHƠI THỬ THÀNH CÔNG trong trình Instant Games của FB. Đã điền: icon (đã lưu), Category=Game.
  - ĐANG VƯỚNG (chưa nộp review được): 2 trường bắt buộc trong Cài đặt cơ bản KHÔNG lưu được là **URL chính sách quyền riêng tư** và **Xóa dữ liệu người dùng**. Lý do: FB tự tải URL để xác minh; trang `lay-co.onrender.com/privacy` là SPA render client (raw HTML gần như rỗng) và server Render free hay ngủ → FB từ chối. (Thử URL google.com thì FB chấp nhận ngay → xác nhận là do trang privacy.)
  - ĐÃ SỬA XONG: dùng **GitHub Pages** (luôn sống). Đã commit `privacy.html` (nội dung thật) vào GỐC repo, bật Pages (main /root). Trang live tại **https://imyournpc-hue.github.io/lay-co/privacy.html**.
  - ĐÃ ĐIỀN & LƯU trên FB: cả 2 trường "URL chính sách quyền riêng tư" và "Xóa dữ liệu người dùng" = URL Pages ở trên. Cảnh báo "Currently ineligible" ĐÃ HẾT. Cài đặt cơ bản HOÀN TẤT (icon + category Game + 2 URL).

BƯỚC CUỐI CÒN LẠI (chỉ user làm được — cần giấy tờ thật):
- Vào FB app 1586405876152426 → Trường hợp sử dụng → tab **Xét duyệt** → chuỗi "Các bước xem xét Trò chơi tức thì":
  1. **Xác minh doanh nghiệp** (đang X đỏ, BẮT BUỘC): cần liên kết Business Manager + nộp giấy tờ pháp lý/danh tính doanh nghiệp thật. Claude KHÔNG làm hộ bước KYC này.
  2. Sau khi xác minh xong: gửi lần lượt **Xem xét chương trình đối tác** → **Xem xét chính sách** → **Xem xét chất lượng** (bấm nút gửi từng mục). Facebook duyệt 3–5 ngày.
  3. (Tùy chọn, làm sau) IAP / quảng cáo / bot review.
- Nhắc: bundle đang ở giai đoạn "Đang thử nghiệm"; sau khi review đạt, cần Push to Production bản bundle.
- GitHub: user **imyournpc-hue**, repo **https://github.com/imyournpc-hue/lay-co** (push bằng `day-len-github.bat`).
- Render: đăng nhập q