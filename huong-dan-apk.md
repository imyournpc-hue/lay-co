# Hướng dẫn build APK (Android) cho Lày cỏ

Đã thiết lập đóng gói Android bằng **Capacitor** + build tự động trên **GitHub Actions**.
Không cần cài Android Studio hay SDK trên máy bạn — GitHub build hộ trên đám mây.

- **Package ID (định danh app):** `com.laycos.game` — giữ cố định, dùng luôn cho CH Play sau này.
- **Tên hiển thị:** Lày cỏ

## Đã thêm vào dự án
- `lay-co/capacitor.config.json` — cấu hình Capacitor (appId, tên, thư mục web `dist`).
- `lay-co/package.json` — thêm `@capacitor/core`, `@capacitor/android`, `@capacitor/cli`.
- `.github/workflows/build-android.yml` — workflow CI: cài Node + JDK 17 → build web → tạo dự án Android → build **APK debug** → đăng APK làm *Artifact*.
- Thư mục `android/` KHÔNG lưu trong repo — CI tự tạo mỗi lần build (đã thêm vào `.gitignore`).

## Cách lấy file APK
1. Đẩy code lên GitHub. Mở **Git Bash** (hoặc CMD) tại thư mục `Lc` rồi chạy 2 lệnh:
   ```
   git pull origin main --no-edit
   git push origin main
   ```
   (Cần `pull` trước vì repo GitHub đang có thêm 1 commit `privacy.html`. Lần đẩy này sẽ đưa cả mã Instant Games + Capacitor + workflow lên, tự kích hoạt build APK.)
2. Vào repo trên GitHub → tab **Actions** → chọn lần chạy **"Build Android APK"** mới nhất.
   - Lần đầu build mất ~5–8 phút (tải Gradle/Android SDK trên runner).
3. Kéo xuống mục **Artifacts** → tải **`lay-co-debug-apk`** → giải nén được `app-debug.apk`.
4. Copy APK sang điện thoại Android, bật "Cài từ nguồn không xác định", rồi cài để chơi thử.
   - Có thể bấm **Run workflow** (nút xanh ở tab Actions) để build tay bất cứ lúc nào.

## Lưu ý
- Đây là **APK debug** — dùng để cài thử/chia sẻ nội bộ, KHÔNG lên CH Play được.
- Muốn **lên CH Play** cần bản **AAB đã ký (release)**:
  1. Tạo **keystore** (khóa ký) và GIỮ THẬT KỸ — mất là không cập nhật app được nữa.
  2. Đưa keystore + mật khẩu vào **GitHub Secrets**, sửa workflow để `bundleRelease` + ký.
  3. Mua **Play Console $25**, xác minh danh tính, tạo app, tải AAB lên; tài khoản cá nhân mới bắt buộc **closed testing 12 tester × 14 ngày** trước khi phát hành.
  - Khi bạn muốn làm bước release/ký, báo tôi — tôi sẽ thêm phần ký vào workflow.
- Đăng nhập Google/Facebook (Firebase popup) có thể không chạy trong app Android; phần chơi với máy thì chạy bình thường. Sẽ xử lý riêng khi làm bản release nếu cần.
