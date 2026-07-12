import { QUE_THANG_HIEP } from '../game/constants.js';

// ── Bảng điểm que đũa trực quan: 4 ô, đầy `count` que ──
export default function ChopstickScore({ count }) {
  return (
    <div className="flex items-end gap-1.5" aria-label={`${count} que`}>
      {Array.from({ length: QUE_THANG_HIEP }, (_, i) =>
        i < count ? (
          // que thật — key theo (i, count) để que mới nhận có animation bay vào
          <div
            key={`s${i}-${count}`}
            className="stick-in h-9 w-2 rounded-full bg-tre shadow-md border border-black/20"
          />
        ) : (
          // ô trống
          <div key={`e${i}`} className="h-9 w-2 rounded-full border border-dashed border-kem/25" />
        )
      )}
    </div>
  );
}
