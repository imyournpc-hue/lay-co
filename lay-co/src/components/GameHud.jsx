// ── Thanh trên cùng: thoát, số hiệp, nút "?" luật nhanh ──
export default function GameHud({ hiep, onExit, onHelp }) {
  return (
    <div className="flex items-center justify-between pt-2">
      <button
        className="w-9 h-9 rounded-full bg-cham border border-kem/20 text-kem/80 font-bold"
        onClick={onExit}
        aria-label="Thoát về menu"
      >
        ✕
      </button>
      <div className="text-sm font-bold tracking-wide text-kem/80">Hiệp {hiep} / 3</div>
      <button
        className="w-9 h-9 rounded-full bg-cham border border-kem/20 text-vang font-bold"
        onClick={onHelp}
        aria-label="Luật chơi nhanh"
      >
        ?
      </button>
    </div>
  );
}
