import ChopstickScore from './ChopstickScore.jsx';

// ── Thanh đối phương phía trên màn hình (máy hoặc người online) ──
export default function OpponentBar({ que, hiepThang, ten = 'Máy', emoji = '🤖', phu = '' }) {
  return (
    <div className="flex items-center justify-between px-1 py-2">
      <div className="flex items-center gap-2.5">
        <div className="w-11 h-11 rounded-full bg-cham border-2 border-tho flex items-center justify-center text-2xl">
          {emoji}
        </div>
        <div>
          <div className="font-bold leading-tight">{ten}</div>
          <div className="text-xs text-kem/60 h-4">
            {phu ? <span className="animate-pulse">{phu}</span> : ''}
          </div>
        </div>
        {/* chấm hiệp đã thắng */}
        <div className="flex gap-1 ml-1">
          {[0, 1].map((i) => (
            <div
              key={i}
              className={`w-2.5 h-2.5 rounded-full ${i < hiepThang ? 'bg-tho' : 'border border-kem/30'}`}
            />
          ))}
        </div>
      </div>
      <ChopstickScore count={que} />
    </div>
  );
}
