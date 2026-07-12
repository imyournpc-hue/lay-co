// ── Cầu nối Facebook Instant Games SDK v8.0 (Zero Permissions) ──
// Chỉ dùng trong bản build Instant Games (entry main.fbinstant.jsx).
// SDK được nạp từ CDN của Facebook trong index.fbinstant.html:
//   https://connect.facebook.net/en_US/fbinstant.8.0.js
//
// Zero Permissions (bắt buộc cho game mới từ 8/2025): game KHÔNG hỏi quyền
// gì thêm, chỉ dùng các API lõi. Vì vậy ở đây ta chỉ:
//   initializeAsync → báo tiến độ tải → startGameAsync → chơi.
// Không gọi bất kỳ API cần cấp quyền nào.

// Khi chạy ngoài Facebook (localhost để thử), không có window.FBInstant.
// Ta trả về "shim" giả để game vẫn chạy được bình thường khi dev.
const co_FBInstant = typeof window !== 'undefined' && window.FBInstant;

/** true nếu đang thật sự chạy trong khung Instant Games của Facebook */
export const trongInstantGames = !!co_FBInstant;

/**
 * Khởi tạo SDK, báo tiến độ tải, rồi start game.
 * @param {(phanTram:number)=>void} baoTienDo callback cập nhật % tải (0–100)
 * @returns {Promise<void>} resolve khi game sẵn sàng hiển thị
 */
export async function khoiTaoInstant(baoTienDo = () => {}) {
  if (!co_FBInstant) {
    // Dev ngoài Facebook: giả lập tải nhanh cho mượt
    for (let p = 20; p <= 100; p += 40) {
      baoTienDo(p);
      await new Promise((r) => setTimeout(r, 80));
    }
    return;
  }

  const FB = window.FBInstant;
  await FB.initializeAsync();

  // Báo tiến độ tải (Zero Permissions yêu cầu gọi setLoadingProgress
  // và startGameAsync để bỏ màn chặn tải cho người chơi).
  for (let p = 25; p <= 100; p += 25) {
    FB.setLoadingProgress(p);
    baoTienDo(p);
    await new Promise((r) => setTimeout(r, 60));
  }

  await FB.startGameAsync();
}

/**
 * Lấy thông tin người chơi FBInstant (có thể null/ẩn danh với Zero Permissions).
 * @returns {{ ten:string|null, anh:string|null }}
 */
export function nguoiChoiInstant() {
  if (!co_FBInstant) return { ten: null, anh: null };
  const P = window.FBInstant.player;
  try {
    return { ten: P.getName?.() ?? null, anh: P.getPhoto?.() ?? null };
  } catch {
    return { ten: null, anh: null };
  }
}

/** Thoát game an toàn (nút Thoát trong khung Instant Games) */
export function thoatInstant() {
  if (co_FBInstant) window.FBInstant.quit?.();
}
