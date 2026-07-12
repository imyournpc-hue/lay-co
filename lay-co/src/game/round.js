// ── Phân xử một vòng chơi ──────────────────────────
// move = { ngon: 0–5, ho: 0–10 } hoặc null nếu hết giờ chưa chốt.
//
// Kết quả trả về:
//   tong      : tổng ngón thật của 2 bên (null nếu có bên bỏ lượt)
//   dung      : [bên 0 hô đúng?, bên 1 hô đúng?]
//   winner    : 0 | 1 | null (null = hòa hoặc không ai đúng)
//   thongSinh : cả hai cùng đúng → "thồng sinh"
//   timeout   : chỉ số bên bị xử thua vì hết giờ (null nếu không có)

export function laMoveHopLe(m) {
  return m != null && m.ngon != null && m.ho != null;
}

export function resolveRound(m0, m1) {
  const ok0 = laMoveHopLe(m0);
  const ok1 = laMoveHopLe(m1);

  // Hết giờ chưa chốt đủ lựa chọn → thua vòng đó
  if (!ok0 && !ok1) return { tong: null, dung: [false, false], winner: null, thongSinh: false, timeout: 'both' };
  if (!ok0) return { tong: null, dung: [false, false], winner: 1, thongSinh: false, timeout: 0 };
  if (!ok1) return { tong: null, dung: [false, false], winner: 0, thongSinh: false, timeout: 1 };

  const tong = m0.ngon + m1.ngon;
  const d0 = m0.ho === tong;
  const d1 = m1.ho === tong;

  // Cả hai cùng đúng → thồng sinh (hòa, không ai mất que)
  if (d0 && d1) return { tong, dung: [true, true], winner: null, thongSinh: true, timeout: null };

  // Một bên đúng → "pắt mạ". Không ai đúng (kể cả hô trùng nhau) → không ai được điểm.
  return {
    tong,
    dung: [d0, d1],
    winner: d0 ? 0 : d1 ? 1 : null,
    thongSinh: false,
    timeout: null
  };
}
