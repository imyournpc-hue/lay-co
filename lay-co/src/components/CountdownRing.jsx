// ── Vòng tròn đếm ngược 5 giây ─────────────────────
const R = 30;
const CHU_VI = 2 * Math.PI * R;

export default function CountdownRing({ msLeft, totalMs }) {
  const tiLe = Math.max(0, msLeft / totalMs);
  const giay = Math.ceil(msLeft / 1000);
  const sapHet = msLeft <= 1600 && msLeft > 0;

  return (
    <div className={sapHet ? 'tick-pulse' : ''}>
      <svg viewBox="0 0 72 72" width="64" height="64">
        <circle cx="36" cy="36" r={R} fill="none" stroke="rgba(245,236,215,0.15)" strokeWidth="6" />
        <circle
          cx="36"
          cy="36"
          r={R}
          fill="none"
          stroke={sapHet ? '#c0392b' : '#e9b44c'}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={CHU_VI}
          strokeDashoffset={CHU_VI * (1 - tiLe)}
          transform="rotate(-90 36 36)"
          style={{ transition: 'stroke-dashoffset 0.1s linear' }}
        />
        <text
          x="36"
          y="44"
          textAnchor="middle"
          fontSize="26"
          fontWeight="bold"
          fill={sapHet ? '#c0392b' : '#f5ecd7'}
        >
          {giay}
        </text>
      </svg>
    </div>
  );
}
