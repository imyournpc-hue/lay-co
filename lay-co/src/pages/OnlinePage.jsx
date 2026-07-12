import { useState } from 'react';
import { useOnlineGame } from '../hooks/useOnlineGame.js';
import { PHASE } from '../hooks/useGameLoop.js';
import GameScreen from '../components/GameScreen.jsx';

// ── Chơi online 2 người qua mã phòng ───────────────
export default function OnlinePage({ settings, onExit, onRules }) {
  const on = useOnlineGame();
  const [ten, setTen] = useState(() => localStorage.getItem('layco.ten') ?? '');
  const [maNhap, setMaNhap] = useState('');

  const luuTen = () => localStorage.setItem('layco.ten', ten.trim());

  // ── đang chơi ──
  if (on.giaiDoan === 'choi') {
    const phu = on.doiThuRoi
      ? 'mất kết nối…'
      : on.g.phase === PHASE.CHOOSING
        ? on.doiThuChot ? 'đã chốt ✓' : 'đang chọn…'
        : '';
    return (
      <GameScreen
        g={on.g}
        settings={settings}
        tenDoiThu={on.tenDoiThu}
        emojiDoiThu="🧑"
        phuDoiThu={phu}
        thongBao={on.doiThuRoi ? `${on.tenDoiThu} đang mất kết nối — chờ họ vào lại…` : null}
        onExit={onExit}
        onRules={onRules}
        onChoiLai={on.choiLai}
        dangChoRematch={on.dangChoRematch}
        doiThuMuonChoiLai={on.doiThuMuonChoiLai}
      />
    );
  }

  // ── chờ đối thủ vào phòng ──
  if (on.giaiDoan === 'cho') {
    return (
      <div className="h-dvh max-w-md mx-auto flex flex-col items-center justify-center gap-4 px-6 text-center">
        <div className="text-kem/70">Gửi mã phòng cho bạn bè:</div>
        <div className="text-6xl font-extrabold tracking-[0.3em] text-vang pl-3">{on.maPhong}</div>
        <div className="text-sm text-kem/60 animate-pulse">Đang chờ đối thủ vào phòng…</div>
        <div className="text-xs text-kem/40 max-w-[260px]">
          Đối thủ mở game (cùng wifi hoặc qua mạng nếu server public) → Chơi online → nhập mã này
        </div>
        <button className="btn-main bg-cham border border-kem/25 max-w-[200px] mt-4" onClick={onExit}>
          Hủy
        </button>
      </div>
    );
  }

  // ── menu tạo / vào phòng ──
  return (
    <div className="h-dvh max-w-md mx-auto flex flex-col justify-center gap-3 px-6">
      <h1 className="text-2xl font-extrabold text-center mb-1">🌐 Chơi online</h1>

      <label className="text-sm text-kem/70">Tên của bạn</label>
      <input
        className="rounded-xl bg-cham border border-kem/20 px-4 py-3 text-kem outline-none focus:border-vang"
        value={ten}
        maxLength={16}
        placeholder="Nhập tên…"
        onChange={(e) => setTen(e.target.value)}
      />

      <button
        className="btn-main bg-tho text-kem mt-2 disabled:opacity-50"
        disabled={!ten.trim()}
        onClick={() => { luuTen(); on.taoPhong(ten.trim()); }}
      >
        ➕ Tạo phòng mới
      </button>

      <div className="text-center text-kem/40 text-xs">— hoặc —</div>

      <div className="flex gap-2">
        <input
          className="flex-1 rounded-xl bg-cham border border-kem/20 px-4 py-3 text-kem uppercase tracking-[0.25em] font-bold outline-none focus:border-vang"
          value={maNhap}
          maxLength={4}
          placeholder="MÃ PHÒNG"
          onChange={(e) => setMaNhap(e.target.value.toUpperCase())}
        />
        <button
          className="btn-main bg-vang text-cham-dam !w-auto px-5 disabled:opacity-50"
          disabled={!ten.trim() || maNhap.length !== 4}
          onClick={() => { luuTen(); on.vaoPhong(maNhap, ten.trim()); }}
        >
          Vào
        </button>
      </div>

      {on.loi && <div className="text-tho text-sm text-center fade-up">{on.loi}</div>}

      <button className="btn-main bg-cham border border-kem/25 mt-4" onClick={onExit}>
        ← Về menu
      </button>
    </div>
  );
}
