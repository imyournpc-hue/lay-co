# Hướng dẫn đưa Lày cỏ lên Facebook Instant Games

> Bản build Instant Games đã xong. File nộp: **`lay-co-instant.zip`** (ở thư mục `Lc`, ~0,1 MB — thừa sức dưới giới hạn 50 MB).
> Chạy lại `dong-goi-instant-games.bat` bất cứ lúc nào để tạo lại zip sau khi sửa code.

## Nội dung đã làm trong code
- Entry riêng `lay-co/src/main.fbinstant.jsx` + `lay-co/index.fbinstant.html`: nạp **Instant Games SDK v8.0** từ CDN của Facebook, có màn hình tải riêng.
- `lay-co/src/fbinstant.js`: khởi tạo SDK → báo tiến độ (`setLoadingProgress`) → `startGameAsync` → mới render game. Chạy được cả khi mở ngoài Facebook (giả lập) để dễ thử.
- **Zero Permissions** (bắt buộc cho mọi game mới từ 1/8/2025): game KHÔNG hỏi thêm quyền nào, chỉ dùng API lõi. Bản Instant Games ẩn đăng nhập Firebase (Google/FB) và ẩn "Chơi online" cho lần review đầu → chỉ chơi với máy, không cần mạng, duyệt nhanh.
- `lay-co/vite.config.fbinstant.js`: build đường dẫn tương đối (`base:'./'`), tắt PWA/service worker (Instant Games chạy trong iframe).
- `fbapp-config.json` (kèm trong zip): khai `orientation: PORTRAIT`.

## Các bước trên Facebook (bạn tự làm — tôi không nhập mật khẩu/secret hộ)

### 1. Tạo app Instant Games (app THỨ 2, tách khỏi app Login)
Không gộp được với app "Lay co" (App ID 1900129903964266) đang dùng cho Facebook Login — use case khác nhau.
1. Vào https://developers.facebook.com/apps → **Create App**.
2. Chọn use case **"Games"** → loại **"Instant Games"** (Trò chơi tức thì).
3. Đặt tên (vd "Lày cỏ"), tạo xong ghi lại **App ID mới**.

### 2. Chọn Zero Permissions
Trong app mới → phần cấu hình Instant Games / Connection Experience → chọn **Network Enabled Zero Permissions**. (Với app tạo sau 1/8/2025 đây là lựa chọn mặc định/duy nhất.)

### 3. Upload bundle
1. App Dashboard → **Web Hosting** (hoặc Instant Games → Hosting).
2. **Upload Version** → chọn file **`lay-co-instant.zip`**.
3. Sau khi upload, **Push to Production** phiên bản vừa tải (để bản review trỏ đúng).

### 4. Điền thông tin bắt buộc trước khi review
- **App Icon** (1024×1024), ảnh cover, mô tả game (tiếng Việt được).
- **Category**: Games → Casual/Board.
- **Privacy Policy URL**: dùng lại trang đã có → `https://lay-co.onrender.com/privacy`.
- **Data Handling / App uses**: khai đúng là game không thu thập dữ liệu ngoài Meta (đúng tinh thần Zero Permissions).
- Test thử: mở **https://www.facebook.com/embed/instantgames/<APP_ID>/player?game_url=...** hoặc dùng nút Play trong dashboard để chơi thử trước khi nộp.

### 5. Nộp review
- Vào **App Review** → nộp. Instant Games thường duyệt **3–5 ngày làm việc**.
- Nếu bị từ chối, đọc lý do trong dashboard rồi sửa (thường là thiếu icon/mô tả hoặc lỗi tải).

## Kiếm tiền (làm SAU khi game đã live)
- **Audience Network** (quảng cáo trong Instant Games): bật interstitial/rewarded qua API `FBInstant.getInterstitialAdAsync` / `getRewardedVideoAsync`. Meta giữ ~30%. Cần đăng ký **payout** (thông tin thanh toán) trong Business settings.
- **IAP** (mua trong game): `FBInstant.payments` — dùng cho gói premium bỏ quảng cáo.
- (Hai phần này chưa gắn vào code — khi nào muốn thì báo, tôi thêm và build lại.)

## Ghi chú
- Bản web thường (Google/FB login + online) **không đổi**, vẫn chạy ở https://lay-co.onrender.com. Instant Games là bản build tách riêng.
- Muốn thêm "Chơi online" vào bản Instant Games sau này: bỏ điều kiện ẩn nút trong `HomePage.jsx` và khai domain `lay-co.onrender.com` vào phần cho phép kết nối mạng của app Instant Games.
