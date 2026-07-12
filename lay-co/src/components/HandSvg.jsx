// ── Bàn tay SVG: nắm đấm hoặc xòe 0–5 ngón ─────────
// ngon = null → nắm đấm (chưa reveal). ngon = 0..5 → xòe bấy nhiêu ngón.
// lat = true → xoay 180° (tay đối phương ở phía trên).

const DA = '#f0c795';   // màu da
const VIEN = '#a4703f'; // viền

// vị trí + chiều cao 4 ngón (trỏ → út)
const FINGERS = [
  { x: 28, h: 36 },
  { x: 40, h: 43 },
  { x: 52, h: 40 },
  { x: 64, h: 30 }
];

export default function HandSvg({ ngon = null, lat = false, size = 92 }) {
  const reveal = ngon != null;
  const soNgonDai = reveal ? Math.min(ngon, 4) : 0; // số ngón (trừ ngón cái) xòe lên
  const caiXoe = reveal && ngon === 5;

  return (
    <svg
      viewBox="0 0 100 118"
      width={size}
      height={size * 1.18}
      className={reveal ? 'hand-pop' : ''}
      style={lat ? { transform: 'rotate(180deg)' } : undefined}
      aria-label={reveal ? `Xòe ${ngon} ngón` : 'Nắm đấm'}
    >
      {/* 4 ngón: xòe = rect dài, gập = đốt ngón ngắn */}
      {FINGERS.map((f, i) => {
        const up = i < soNgonDai;
        const h = up ? f.h : 10;
        return (
          <rect
            key={i}
            x={f.x}
            y={64 - h}
            width={10.5}
            height={h + 12}
            rx={5.2}
            fill={DA}
            stroke={VIEN}
            strokeWidth="2"
          />
        );
      })}

      {/* lòng bàn tay */}
      <rect x="25" y="62" width="51" height="46" rx="15" fill={DA} stroke={VIEN} strokeWidth="2.5" />

      {/* ngón cái: xòe chéo ra ngoài hoặc gập trước lòng bàn tay */}
      {caiXoe ? (
        <rect
          x="2"
          y="58"
          width="11"
          height="34"
          rx="5.5"
          fill={DA}
          stroke={VIEN}
          strokeWidth="2"
          transform="rotate(-30 13 92)"
        />
      ) : (
        <rect x="20" y="70" width="12" height="26" rx="6" fill={DA} stroke={VIEN} strokeWidth="2" />
      )}

      {/* nếp đốt ngón trên nắm đấm cho giống tay thật */}
      {!reveal && (
        <g stroke={VIEN} strokeWidth="1.6" opacity="0.55">
          <line x1="38" y1="63" x2="38" y2="72" />
          <line x1="50" y1="63" x2="50" y2="72" />
          <line x1="62" y1="63" x2="62" y2="72" />
        </g>
      )}
    </svg>
  );
}
