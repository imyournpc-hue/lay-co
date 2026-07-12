import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// ── Cấu hình build riêng cho Facebook Instant Games ──
// Khác bản web:
//  - base: './'  → mọi đường dẫn asset là TƯƠNG ĐỐI (bắt buộc, vì bundle
//    chạy trên CDN của Facebook, không biết trước domain).
//  - KHÔNG dùng PWA/service worker (Instant Games chạy trong iframe của FB).
//  - Entry là index.fbinstant.html; xuất ra thư mục dist-fbinstant.
// Đóng gói zip: xem scripts/dong-goi-fbinstant.mjs
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist-fbinstant',
    emptyOutDir: true,
    rollupOptions: {
      input: 'index.fbinstant.html'
    }
  }
});
