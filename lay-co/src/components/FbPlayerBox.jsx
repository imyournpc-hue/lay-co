import { nguoiChoiInstant } from '../fbinstant.js';

// ── Lời chào người chơi trong bản Facebook Instant Games ──
// Zero Permissions: tên/ảnh có thể null (ẩn danh) — khi đó chỉ chào chung.
export default function FbPlayerBox() {
  const { ten, anh } = nguoiChoiInstant();
  if (!ten && !anh) return null;

  return (
    <div className="flex items-center gap-2 bg-cham/60 border border-kem/15 rounded-full pl-1.5 pr-4 py-1.5">
      {anh ? (
        <img src={anh} alt="" className="w-7 h-7 rounded-full" referrerPolicy="no-referrer" />
      ) : (
        <div className="w-7 h-7 rounded-full bg-vang text-cham-dam font-bold flex items-center justify-center">
          {(ten ?? '?')[0]}
        </div>
      )}
      <span className="text-sm font-semibold max-w-[160px] truncate">
        Chào {ten ?? 'bạn'}!
      </span>
    </div>
  );
}
