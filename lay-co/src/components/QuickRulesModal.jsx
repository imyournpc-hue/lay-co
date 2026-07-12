// ── Modal luật chơi nhanh (nút "?") ────────────────
export default function QuickRulesModal({ onClose, onXemDayDu }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-5" onClick={onClose}>
      <div
        className="bg-cham rounded-2xl border border-kem/20 p-5 max-w-sm w-full space-y-2.5 text-sm leading-relaxed"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="font-extrabold text-lg text-vang">Luật nhanh</h2>
        <p>Hai bên cùng lúc <b>xòe 0–5 ngón</b> và <b>hô một con số</b>.</p>
        <p>Ai hô đúng <b>tổng ngón tay của cả hai</b> → thắng vòng (<b className="text-vang">pắt mạ</b> 🐴), lấy 1 que của đối phương.</p>
        <p>Cả hai cùng đúng → hòa (<b>thồng sinh</b>). Không ai đúng → chơi tiếp.</p>
        <p>Gom đủ <b>4 que</b> thắng hiệp — thua trắng là <b className="text-tho">pạc pản</b>. Thắng 2 hiệp thắng trận.</p>
        <p className="text-kem/60 text-xs">⏱ Hết 5 giây chưa chốt là thua vòng đó!</p>
        <div className="flex gap-2 pt-1">
          <button className="btn-main bg-vang text-cham-dam !py-2.5 text-sm" onClick={onClose}>
            Chơi tiếp
          </button>
          <button className="btn-main bg-cham-dam border border-kem/25 !py-2.5 text-sm" onClick={onXemDayDu}>
            Luật đầy đủ
          </button>
        </div>
      </div>
    </div>
  );
}
