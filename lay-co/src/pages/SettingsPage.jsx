import { AI_LEVELS } from '../game/ai/index.js';

function TheChon({ chon, onClick, disabled, ten, moTa }) {
  return (
    <button
      className={`w-full text-left rounded-2xl border p-4 transition-colors ${
        chon ? 'border-vang bg-cham' : 'border-kem/15 bg-cham/50'
      } ${disabled ? 'opacity-45' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      <div className="flex items-center justify-between">
        <span className="font-bold">{ten}</span>
        {chon && <span className="text-vang font-bold">✓</span>}
      </div>
      <div className="text-xs text-kem/60 mt-1">{moTa}</div>
    </button>
  );
}

// ── Cài đặt: chế độ ra tay + mức AI (lưu localStorage) ──
export default function SettingsPage({ settings, onSaveSettings, nav }) {
  return (
    <div className="min-h-dvh max-w-md mx-auto px-5 pb-10">
      <div className="sticky top-0 bg-cham-dam/95 py-3 flex items-center gap-3">
        <button
          className="w-9 h-9 rounded-full bg-cham border border-kem/20 font-bold"
          onClick={() => nav('home')}
        >
          ←
        </button>
        <h1 className="font-extrabold text-xl">Cài đặt</h1>
      </div>

      <div className="space-y-3">
        <h2 className="font-bold text-vang pt-2">Cách ra tay</h2>
        <TheChon
          chon={settings.inputMode === 'doan'}
          onClick={() => onSaveSettings({ inputMode: 'doan' })}
          ten="Đoán ngón (dễ cho người mới)"
          moTa="Chọn ngón mình xòe → đoán ngón đối phương. Số hô được tự tính, kèm khẩu ngữ Tày–Nùng. Chạm 2 lần là chốt."
        />
        <TheChon
          chon={settings.inputMode === 'ho'}
          onClick={() => onSaveSettings({ inputMode: 'ho' })}
          ten="Hô số (truyền thống)"
          moTa="Tự chọn ngón xòe và tự hô số 0–10 như chơi thật. Số ngoài khoảng hợp lệ chỉ làm mờ, vẫn hô được — hô tự do!"
        />
        <p className="text-xs text-kem/50">
          Không đổi được chế độ giữa vòng đang đếm ngược — cài đặt áp dụng từ ván sau.
        </p>

        <h2 className="font-bold text-vang pt-3">Độ khó của máy</h2>
        {Object.values(AI_LEVELS).map((lv) => (
          <TheChon
            key={lv.id}
            chon={settings.aiLevel === lv.id}
            disabled={!lv.coSan}
            onClick={() => onSaveSettings({ aiLevel: lv.id })}
            ten={lv.ten + (lv.coSan ? '' : ' (sắp có)')}
            moTa={lv.moTa}
          />
        ))}
      </div>
    </div>
  );
}
