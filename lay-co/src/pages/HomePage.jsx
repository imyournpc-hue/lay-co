import { useState } from 'react';
import AuthBox from '../components/AuthBox.jsx';

// ── Menu chính ─────────────────────────────────────
export default function HomePage({ settings, onSaveSettings, nav }) {
  // Lần đầu mở game: hỏi để gợi ý chế độ ra tay phù hợp
  const [hoiIntro, setHoiIntro] = useState(!settings.daHoiIntro);

  const traLoi = (bietChoi) => {
    onSaveSettings({ daHoiIntro: true, inputMode: bietChoi ? 'ho' : 'doan' });
    setHoiIntro(false);
    if (!bietChoi) nav('rules');
  };

  return (
    <div className="h-dvh max-w-md mx-auto flex flex-col items-center justify-center gap-3 px-6 text-center">
      <div className="text-5xl">✋🎋</div>
      <h1 className="text-5xl font-extrabold text-vang tracking-wide" style={{ textShadow: '0 3px 0 #c0392b' }}>
        Lày cỏ
      </h1>
      <p className="text-kem/70 text-sm mb-4">
        Trò chơi dân gian của người Tày, Nùng — Cao Bằng
      </p>

      <div className="w-full max-w-xs space-y-3">
        <button className="btn-main bg-tho text-kem shadow-lg" onClick={() => nav('game')}>
          🎮 Chơi với máy
        </button>
        <button className="btn-main bg-vang text-cham-dam shadow-lg" onClick={() => nav('online')}>
          🌐 Chơi online
        </button>
        <button className="btn-main bg-cham border border-kem/25" onClick={() => nav('rules')}>
          📜 Luật chơi
        </button>
        <button className="btn-main bg-cham border border-kem/25" onClick={() => nav('settings')}>
          ⚙️ Cài đặt
        </button>
      </div>

      <div className="mt-4"><AuthBox /></div>

      <p className="text-kem/40 text-xs mt-2">Chơi với máy hoặc online 2 người qua mã phòng</p>
      <button className="text-kem/30 text-[11px] underline" onClick={() => nav('privacy')}>
        Chính sách quyền riêng tư
      </button>

      {/* Hỏi lần đầu để gợi ý chế độ ra tay */}
      {hoiIntro && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-6">
          <div className="bg-cham rounded-2xl border border-kem/20 p-5 max-w-sm w-full space-y-3 text-center">
            <div className="text-3xl">✋</div>
            <h2 className="font-extrabold text-lg">Bạn đã biết chơi lày cỏ chưa?</h2>
            <p className="text-sm text-kem/70">Để mình chọn cách ra tay phù hợp cho bạn nhé.</p>
            <button className="btn-main bg-vang text-cham-dam !py-2.5 text-sm" onClick={() => traLoi(false)}>
              Chưa — chỉ mình cách chơi (chế độ Đoán ngón)
            </button>
            <button className="btn-main bg-cham-dam border border-kem/25 !py-2.5 text-sm" onClick={() => traLoi(true)}>
              Biết rồi — hô số kiểu truyền thống
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
