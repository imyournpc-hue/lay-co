// ── Lưu cài đặt vào localStorage ───────────────────
const KEY = 'layco.settings';

const MAC_DINH = {
  inputMode: 'doan', // 'doan' = Đoán ngón (mặc định) | 'ho' = Hô số truyền thống
  aiLevel: 'de',
  daHoiIntro: false  // đã hỏi "Bạn biết chơi lày cỏ chưa?" lần đầu chưa
};

export function loadSettings() {
  try {
    return { ...MAC_DINH, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
  } catch {
    return { ...MAC_DINH };
  }
}

export function saveSettings(patch) {
  const s = { ...loadSettings(), ...patch };
  localStorage.setItem(KEY, JSON.stringify(s));
  return s;
}
