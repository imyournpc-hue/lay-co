import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// Cấu hình Vite + PWA: cài được lên màn hình chính điện thoại
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['pwa-192.png', 'pwa-512.png'],
      manifest: {
        name: 'Lày cỏ Online',
        short_name: 'Lày cỏ',
        description: 'Trò chơi dân gian lày cỏ của người Tày, Nùng (Cao Bằng)',
        lang: 'vi',
        display: 'standalone',
        orientation: 'portrait',
        theme_color: '#2b3a67',
        background_color: '#1e2a4a',
        start_url: '.',
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      }
    })
  ]
});
