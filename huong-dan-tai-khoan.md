# Hướng dẫn tạo tài khoản cho game Lày cỏ

Làm xong bước nào, gửi cho Claude thông tin ở mục **"Gửi lại cho Claude"** của bước đó — Claude sẽ gắn code tương ứng.

## Bước 1 — Firebase (đăng nhập Google + Facebook, ~5 phút)

1. Mở https://console.firebase.google.com (đăng nhập Google sẵn).
2. Bấm **Create a project** → đặt tên `lay-co` → tắt Google Analytics cũng được → Create.
3. Trong project: bấm biểu tượng **</>** (Add app → Web) → đặt tên `lay-co-web` → Register.
4. Màn hình hiện đoạn `const firebaseConfig = { apiKey: "...", ... }`.
5. Menu trái: **Build → Authentication → Get started** → tab **Sign-in method** → bật **Google** (chọn email hỗ trợ) → Save.

**Gửi lại cho Claude:** cả đoạn `firebaseConfig` (không phải mật khẩu, chỉ là khóa công khai).

## Bước 2 — Facebook App (~5 phút, cần cho nút đăng nhập Facebook)

1. Mở https://developers.facebook.com → **My Apps → Create App**.
2. Use case: chọn **Authenticate and request data from users with Facebook Login** → Next.
3. App name: `Lay co` → email liên hệ → Create app.
4. Vào **App settings → Basic**: chép **App ID** và **App Secret**.
5. Quay lại Firebase → Authentication → Sign-in method → bật **Facebook** → dán App ID + Secret → chép cái **OAuth redirect URI** Firebase đưa → dán vào Facebook: Products → Facebook Login → Settings → **Valid OAuth Redirect URIs** → Save.

**Gửi lại cho Claude:** App ID (KHÔNG gửi App Secret vào chat — chỉ dán trực tiếp vào Firebase).

## Bước 3 — Render.com (server online qua Internet, miễn phí)

1. Mở https://render.com → Sign up bằng GitHub hoặc Google.
2. Cần code nằm trên GitHub: tạo tài khoản https://github.com nếu chưa có.

**Gửi lại cho Claude:** báo "xong Render + GitHub" — Claude sẽ chuẩn bị repo + file cấu hình deploy tự động.

## Bước 4 — Google Play Console ($25, làm sớm vì chờ lâu nhất)

1. Mở https://play.google.com/console → đăng ký tài khoản cá nhân, trả $25 (thẻ Visa/Master).
2. Xác minh danh tính theo hướng dẫn của Google (CMND/CCCD, có thể mất vài ngày).
3. Lưu ý: tài khoản cá nhân mới bắt buộc vòng thử nghiệm kín **12 người dùng thật trong 14 ngày** trước khi được phát hành công khai — rủ sẵn bạn bè có máy Android.

**Gửi lại cho Claude:** báo "xong Play Console" — Claude sẽ thêm Capacitor và hướng dẫn build file .aab để tải lên.

## Ghi chú

- Claude KHÔNG bao giờ cần mật khẩu của bạn. Chỉ cần: firebaseConfig (bước 1) và App ID (bước 2).
- App Secret của Facebook tuyệt đối không gửi vào chat, không đưa vào code — chỉ dán trong trang Firebase.
