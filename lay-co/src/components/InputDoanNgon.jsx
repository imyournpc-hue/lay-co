import { hienThiHo } from '../game/calls.js';
import { NGON_MAX } from '../game/constants.js';

// Một dãy 6 nút 0–5 dùng chung cho cả 2 câu hỏi
function DayNut({ chon, onPick, disabled }) {
  return (
    <div className="grid grid-cols-6 gap-1.5">
      {Array.from({ length: NGON_MAX + 1 }, (_, v) => (
        <button
          key={v}
          className={`btn-num ${chon === v ? 'btn-num-on' : ''}`}
          disabled={disabled}
          onClick={() => onPick(v)}
        >
          {v}
        </button>
      ))}
    </div>
  );
}

// ── Chế độ "Đoán ngón" (mặc định, dễ cho người mới) ──
// Cùng MỘT dãy nút hỏi 2 câu liên tiếp:
//   1. "Bạn xòe mấy ngón?"  2. "Đoán đối phương xòe mấy ngón?"
// Số hô = tổng 2 lựa chọn, hệ thống tự tính. Chạm lần 2 là chốt.
// Cho phép quay lại sửa bước 1 trước khi hết giờ.
export default function InputDoanNgon({ move, onChange, disabled }) {
  const buoc = move.ngon == null ? 1 : move.doan == null ? 2 : 3; // 3 = đã chốt

  const suaXoe = () => onChange({ ngon: null, doan: null, ho: null });

  return (
    <div className="space-y-2">
      {/* nhãn câu hỏi / tóm tắt */}
      <div className="flex items-center justify-between min-h-[24px]">
        {buoc === 1 && <div className="text-sm font-semibold">Bạn xòe mấy ngón?</div>}
        {buoc === 2 && (
          <>
            <div className="text-sm font-semibold">Đoán đối phương xòe mấy ngón?</div>
            <button className="text-xs text-vang underline" disabled={disabled} onClick={suaXoe}>
              ← Sửa (đang xòe {move.ngon})
            </button>
          </>
        )}
        {buoc === 3 && (
          <>
            <div className="text-sm">
              Xòe <b className="text-vang">{move.ngon}</b> • Đoán <b className="text-vang">{move.doan}</b>{' '}
              → Hô <b className="text-vang">{hienThiHo(move.ho)}</b> ✓
            </div>
            <button className="text-xs text-vang underline shrink-0" disabled={disabled} onClick={suaXoe}>
              Chọn lại
            </button>
          </>
        )}
      </div>

      {/* dãy nút: bước 1 chọn ngón xòe; bước 2/3 chọn (hoặc sửa) số đoán */}
      <DayNut
        chon={buoc === 1 ? move.ngon : move.doan}
        disabled={disabled}
        onPick={(v) =>
          buoc === 1
            ? onChange({ ngon: v })
            : onChange({ doan: v, ho: move.ngon + v }) // chốt lượt (vẫn sửa được)
        }
      />
    </div>
  );
}
