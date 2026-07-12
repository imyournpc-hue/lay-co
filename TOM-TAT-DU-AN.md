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
- Render: đăng nhập qua GitHub, service **lay-co** (deploy từ public repo; build: `cd lay-co && npm install && npm run build && cd ../server && npm install`; start: `node server/index.js`).

## File & quy trình
- `lay-co/` mã nguồn game; `server/` server online; `dist/` là bản build.
- `chay-game.bat` = cài + build + mở cửa sổ Lc Server. `dev.bat` = vite dev. `day-len-github.bat` = đẩy code (Render tự deploy lại hoặc bấm Manual Deploy).
- `huong-dan-tai-khoan.md` = hướng dẫn các bước tài khoản còn lại.

## Chưa làm — thứ tự gợi ý
1. **Instant Games** — ✅ PHẦN CODE + ĐÓNG GÓI ĐÃ XONG (`lay-co-instant.zip`). Còn lại là việc trên tài khoản FB: tạo app FB thứ 2 use case "Trò chơi tức thì" (không gộp được với app Login), chọn Zero Permissions, upload zip, điền icon/mô tả/privacy, nộp review 3–5 ngày. Xem `huong-dan-instant-games.md`. Kiếm tiền (làm sau khi live): Audience Network (Meta giữ ~30%) + IAP, cần đăng ký payout — chưa gắn vào code.
   - File mới: `lay-co/index.fbinstant.html`, `lay-co/src/main.fbinstant.jsx`, `lay-co/src/fbinstant.js`, `lay-co/src/components/FbPlayerBox.jsx`, `lay-co/vite.config.fbinstant.js`, `lay-co/fbapp-config.json`, `dong-goi-instant-games.bat`. Sửa: `App.jsx`, `HomePage.jsx` (thêm prop `target`), `package.json` (script `build:fbinstant`).
2. **APK / CH Play**: ✅ ĐÃ THIẾT LẬP CAPACITOR + CI. Package ID **com.laycos.game**. Đã thêm `lay-co/capacitor.config.json`, deps Capacitor trong `package.json`, và workflow `.github/workflows/build-android.yml` (GitHub Actions tự build **APK debug**, tải ở tab Actions → Artifacts). Thư mục `android/` không commit (CI tự tạo; đã ignore). Đã test `cap add android` chạy OK trong VM. Hướng dẫn: `huong-dan-apk.md`.
   - CÒN LẠI cho CH Play: mua Play Console **$25** + xác minh danh tính; tạo **keystore** (GIỮ KỸ) + đưa vào GitHub Secrets để build **AAB release đã ký** (sửa workflow thành bundleRelease + ký — báo Claude khi cần); tài khoản cá nhân mới bắt buộc closed testing **12 tester × 14 ngày**.
3. **AdMob + Premium** (sau khi có app Android): quảng cáo interstitial giữa hiệp + rewarded; premium bỏ quảng cáo qua Play Billing (Google giữ 15%), lưu cờ premium theo tài khoản Firebase.
4. **AI mức Khó**: thống kê `history` trong `AiPlayer` để bắt bài.

## Lưu ý kỹ thuật cho Claude phiên sau
- Sandbox Linux: file sync mount ↔ VM **hay bị cắt cụt/trễ** — file quan trọng nên ghi bằng bash heredoc vào `/sessions/<s>/mnt/Lc/...`; build trong thư mục local VM (vd `~/lc`) rồi copy `dist` về, KHÔNG build trực tiếp trên mount (esbuild segfault trên mount).
- `npm install` quá 45s timeout → chạy lặp với cache, hoặc `--ignore-scripts`.
- Xóa file trong thư mục user cần gọi tool `allow_cowork_file_delete` trước.
- Chrome extension: điều khiển được, nhưng KHÔNG nhập mật khẩu/OTP/App Secret hộ user; các bước đăng nhập user tự làm. Firebase console phải kèm `?authuser=imyournpc@gmail.com` (account mặc định /u/0 là tài khoản khác).
- Đăng nhập Google/FB chỉ chạy trên `localhost`/`127.0.0.1` và `lay-co.onrender.com` (IP LAN bị chặn).
