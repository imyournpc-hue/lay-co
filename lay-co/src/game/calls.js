// Khẩu ngữ Tày–Nùng khi hô số.
// Số chưa có khẩu ngữ xác thực → không có trong bảng, hiển thị số thường.
// Cấu trúc tách riêng để dễ bổ sung/sửa sau khi sưu tầm thêm.
export const KHAU_NGU = {
  1: 'Nhất',
  2: 'Nhị',
  3: 'Slam tỉm slam',
  4: 'Slế hồng slế',
  6: 'Loọc woáy loọc'
};

/** Trả về khẩu ngữ của số n, hoặc null nếu chưa có */
export function getKhauNgu(n) {
  return KHAU_NGU[n] ?? null;
}

/** Chuỗi hiển thị: "3 — Slam tỉm slam" hoặc chỉ "7" */
export function hienThiHo(n) {
  if (n == null) return '—';
  const k = getKhauNgu(n);
  return k ? `${n} — ${k}` : `${n}`;
}
