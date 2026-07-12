import { getKhauNgu } from '../game/calls.js';
import { NGON_MAX, HO_MAX } from '../game/constants.js';

// ── Chế độ "Hô số" (truyền thống) ──────────────────
// Hỏi 2 câu LẦN LƯỢT tại cùng một vị trí:
//   1. "Xòe mấy ngón?" (0–5) → chọn xong mới hiện
//   2. "Hô số nào?" (0–10) — chạm là chốt lượt.
// Số hô ngoài khoảng hợp lệ [ngón, ngón+5] làm mờ nhẹ nhưng
// VẪN BẤM ĐƯỢC — giữ tinh thần hô tự do. Cho phép quay lại sửa ngón.
export default function InputHoSo({ move, onChange, disabled }) {
  const buoc = move.ngon == null ? 1 : 2;
  const hopLe = (v) => v >= move.ngon && v <= move.ngon + NGON_MAX;

  const suaNgon = () => onChange({ ngon: null, ho: null });

  return (
    <div className="space-y-2">
      {/* nhãn câu hỏi + tóm tắt / nút sửa */}
      <div className="flex items-center justify-between min-h-[24px]">
        {buoc === 1 ? (
          <div className="text-sm font-semibold">Xòe mấy ngón?</div>
        ) : (
          <>
            <div className="text-sm font-semibold">
              {move.ho == null ? (
                'Hô số nào?'
              ) : (
                <>
                  Xòe <b className="text-vang">{move.ngon}</b> — Hô{' '}
                  <b className="text-vang">{move.ho}</b>
                  {getKhauNgu(move.ho) ? ` “${getKhauNgu(move.ho)}”` : ''} ✓
                </>
              )}
            </div>
            <button className="text-xs text-vang underline shrink-0" disabled={disabled} onClick={suaNgon}>
              ← Sửa (đang xòe {move.ngon})
            </button>
          </>
        )}
      </div>

      {/* bước 1: dãy 0–5 chọn ngón xòe */}
      {buoc === 1 && (
        <div className="grid grid-cols-6 gap-1.5">
          {Array.from({ length: NGON_MAX + 1 }, (_, v) => (
            <button key={v} className="btn-num" disabled={disabled} onClick={() => onChange({ ngon: v })}>
              {v}
            </button>
          ))}
        </div>
      )}

      {/* bước 2: dãy 0–10 hô số (hiện sau khi đã chọn ngón) */}
      {buoc === 2 && (
        <div className="grid grid-cols-11 gap-1">
          {Array.from({ length: HO_MAX + 1 }, (_, v) => (
            <button
              key={v}
              className={`rounded-lg font-bold text-sm py-3 border transition-colors ${
                move.ho === v
                  ? 'bg-vang text-cham-dam border-vang'
                  : 'bg-cham text-kem border-kem/20 active:bg-vang active:text-cham-dam'
              } ${hopLe(v) ? '' : 'opacity-40'}`}
              disabled={disabled}
              onClick={() => onChange({ ho: v })}
            >
              {v}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
