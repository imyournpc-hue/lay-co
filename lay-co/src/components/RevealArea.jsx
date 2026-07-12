import HandSvg from './HandSvg.jsx';
import CountdownRing from './CountdownRing.jsx';
import RoundResult from './RoundResult.jsx';
import { hienThiHo } from '../game/calls.js';
import { COUNTDOWN_MS, NGUOI, MAY } from '../game/constants.js';
import { PHASE } from '../hooks/useGameLoop.js';

// Bong bóng hô số hiện ra khi reveal
function BongBongHo({ ho, dung, ben }) {
  return (
    <div
      className={`fade-up rounded-2xl px-3 py-1.5 text-sm font-bold border-2 ${
        dung ? 'bg-vang text-cham-dam border-vang' : 'bg-cham border-kem/25'
      } ${ben === 'trai' ? 'rounded-bl-sm' : 'rounded-tr-sm'}`}
    >
      Hô: {hienThiHo(ho)} {dung ? '✓' : ho != null ? '✗' : ''}
    </div>
  );
}

// ── Khu trung tâm: 2 nắm đấm + đồng hồ; reveal → bung tay + số hô ──
export default function RevealArea({ phase, timeLeft, aiMove, lastRound, tenDoiThu = 'Máy' }) {
  const dangChon = phase === PHASE.CHOOSING;
  const daReveal = phase === PHASE.REVEALING || phase === PHASE.RESULT;
  const moves = lastRound?.moves ?? [null, null];

  return (
    <div className="relative flex-1 flex flex-col items-center justify-center min-h-0">
      {/* tay máy (úp ngược, phía trên) + bong bóng hô */}
      <div className="flex items-center gap-3">
        <HandSvg ngon={daReveal ? aiMove?.ngon ?? null : null} lat size={82} />
        {daReveal && <BongBongHo ho={moves[MAY]?.ho ?? null} dung={lastRound?.dung?.[MAY]} ben="trai" />}
      </div>

      {/* giữa: đồng hồ đếm ngược hoặc tổng thật */}
      <div className="h-16 flex items-center justify-center my-0.5">
        {dangChon ? (
          <CountdownRing msLeft={timeLeft} totalMs={COUNTDOWN_MS} />
        ) : daReveal && lastRound?.tong != null ? (
          <div className="fade-up text-center">
            <div className="text-3xl font-extrabold text-vang leading-none">{lastRound.tong}</div>
            <div className="text-[11px] text-kem/60 uppercase tracking-wider">tổng ngón</div>
          </div>
        ) : null}
      </div>

      {/* tay người chơi + bong bóng hô */}
      <div className="flex items-center gap-3">
        {daReveal && <BongBongHo ho={moves[NGUOI]?.ho ?? null} dung={lastRound?.dung?.[NGUOI]} ben="phai" />}
        <HandSvg ngon={daReveal ? moves[NGUOI]?.ngon ?? null : null} size={82} />
      </div>

      {/* banner kết quả vòng */}
      {phase === PHASE.RESULT && lastRound && (
        <div className="absolute inset-x-0 bottom-1 flex justify-center pointer-events-none">
          <RoundResult round={lastRound} tenDoiThu={tenDoiThu} />
        </div>
      )}
    </div>
  );
}
