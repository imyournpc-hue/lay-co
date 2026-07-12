# Lày cỏ Online — Giai đoạn 1 (chơi với máy)

Web game trò chơi dân gian **lày cỏ** của người Tày, Nùng (Cao Bằng).
React + Vite + Tailwind, mobile-first (~380px), có cấu hình PWA.

## Chạy

```bash
npm install
npm run dev        # phát triển
npm run test:game  # test logic game thuần
npm run build      # build ra dist/ (kèm service worker PWA)
npm run preview    # xem thử bản build
```

Sau khi `npm run build`, có thể copy `lc_server.py` vào cạnh thư mục `dist/`
và chạy `python lc_server.py` để mở server cho máy khác cùng wifi vào chơi.

## Cấu trúc

- `src/game/` — logic thuần (luật, que đũa, hiệp, trận, khẩu ngữ, AI). Không dính React, tái sử dụng cho chế độ online sau này.
- `src/game/ai/` — `AiPlayer` là interface; thêm mức mới bằng cách extends và đăng ký vào `index.js`. Mức Khó (bắt bài từ `history`) chưa cài.
- `src/hooks/useGameLoop.js` — state machine một vòng: CHOOSING → REVEALING → RESULT → (vòng mới / SET_END / MATCH_END), tự động chuyển nhịp.
- `src/components/`, `src/pages/` — UI. Hai chế độ ra tay (`InputDoanNgon`, `InputHoSo`) chỉ là 2 lớp nhập liệu, cùng quy về `{ngon, ho}`.

## Giai đoạn sau

2. Online 2 người qua mã phòng (Node + Socket.io, giữ kín lựa chọn ở server).
3. Đấu đội, bảng xếp hạng, đóng gói APK bằng Capacitor.
