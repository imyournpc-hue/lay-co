import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { khoiTaoInstant } from './fbinstant.js';

// ── Entry cho bản Facebook Instant Games ──
// KHÔNG đăng ký service worker (Instant Games chạy trong iframe của FB).
// Trình tự: khởi tạo SDK + báo tiến độ tải → startGameAsync → render game.

const barFill = document.querySelector('#fb-bar > i');
const splash = document.getElementById('fb-splash');

function capNhatThanhTai(phanTram) {
  if (barFill) barFill.style.width = phanTram + '%';
}

khoiTaoInstant(capNhatThanhTai)
  .catch((e) => console.error('Lỗi khởi tạo Instant Games:', e))
  .finally(() => {
    ReactDOM.createRoot(document.getElementById('root')).render(
      <React.StrictMode>
        <App target="fbinstant" />
      </React.StrictMode>
    );
    // Ẩn màn hình tải sau khi game đã render
    if (splash) {
      splash.style.transition = 'opacity .3s ease';
      splash.style.opacity = '0';
      setTimeout(() => splash.remove(), 320);
    }
  });
