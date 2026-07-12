import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import * as C from '../game/constants.js';
import { resolveRound, laMoveHopLe } from '../game/round.js';
import { matchReducer, initMatch } from '../game/match.js';

// ── State machine của một vòng chơi ────────────────
// CHOOSING → (hết 5s) → REVEALING → RESULT → tự động:
//   CHOOSING (vòng mới) | SET_END (hết hiệp) | MATCH_END (hết trận)
export const PHASE = {
  CHOOSING: 'choosing',
  REVEALING: 'revealing',
  RESULT: 'result',
  SET_END: 'set_end',
  MATCH_END: 'match_end'
};

export function useGameLoop(ai) {
  const [match, dispatch] = useReducer(matchReducer, undefined, initMatch);
  const [phase, setPhase] = useState(PHASE.CHOOSING);
  const [roundNo, setRoundNo] = useState(1);
  const [timeLeft, setTimeLeft] = useState(C.COUNTDOWN_MS);
  const [playerMove, setPlayerMove] = useState({ ngon: null, doan: null, ho: null });
  const [aiMove, setAiMove] = useState(null);   // chỉ lộ ra khi reveal
  const [lastRound, setLastRound] = useState(null);

  // ref để đọc giá trị mới nhất trong timer (tránh closure cũ)
  const playerRef = useRef(playerMove);
  playerRef.current = playerMove;
  const matchRef = useRef(match);
  matchRef.current = match;
  const aiMoveRef = useRef(null);

  useEffect(() => {
    // ── CHOOSING: máy chọn ngầm, đếm ngược 5s ──
    if (phase === PHASE.CHOOSING) {
      aiMoveRef.current = ai.chooseMove();
      setAiMove(null); // giữ kín lựa chọn của máy
      setPlayerMove({ ngon: null, doan: null, ho: null });
      setLastRound(null);
      const end = Date.now() + C.COUNTDOWN_MS;
      setTimeLeft(C.COUNTDOWN_MS);
      const iv = setInterval(() => {
        const left = end - Date.now();
        if (left <= 0) {
          clearInterval(iv);
          setTimeLeft(0);
          setPhase(PHASE.REVEALING);
        } else {
          setTimeLeft(left);
        }
      }, 100);
      return () => clearInterval(iv);
    }

    // ── REVEALING: bung tay đồng thời, phân xử ──
    if (phase === PHASE.REVEALING) {
      const p = playerRef.current;
      const pMove = laMoveHopLe(p) ? { ngon: p.ngon, ho: p.ho } : null;
      const mMove = aiMoveRef.current;
      const res = resolveRound(pMove, mMove);
      setAiMove(mMove);
      setLastRound({ moves: [pMove, mMove], ...res });
      ai.observe({ nguoi: pMove, may: mMove, winner: res.winner });
      const t = setTimeout(() => {
        dispatch({ type: 'ROUND_RESULT', winner: res.winner });
        setPhase(PHASE.RESULT);
      }, C.REVEAL_MS);
      return () => clearTimeout(t);
    }

    // ── RESULT: hiện 1,5s rồi tự động đi tiếp ──
    if (phase === PHASE.RESULT) {
      const t = setTimeout(() => {
        const m = matchRef.current;
        if (m.matchWinner != null) setPhase(PHASE.MATCH_END);
        else if (m.setWinner != null) setPhase(PHASE.SET_END);
        else {
          setRoundNo((n) => n + 1);
          setPhase(PHASE.CHOOSING);
        }
      }, C.RESULT_DELAY_MS);
      return () => clearTimeout(t);
    }

    // ── SET_END: hiện kết quả hiệp (pạc pản...) rồi sang hiệp mới ──
    if (phase === PHASE.SET_END) {
      const t = setTimeout(() => {
        dispatch({ type: 'NEXT_SET' });
        setRoundNo((n) => n + 1);
        setPhase(PHASE.CHOOSING);
      }, C.SET_END_MS);
      return () => clearTimeout(t);
    }
    // MATCH_END: đứng yên chờ người chơi bấm
  }, [phase, roundNo]); // eslint-disable-line react-hooks/exhaustive-deps

  // Cập nhật lựa chọn của người chơi (chỉ khi đang đếm ngược)
  const capNhatMove = useCallback(
    (patch) => {
      if (phase !== PHASE.CHOOSING) return;
      setPlayerMove((m) => ({ ...m, ...patch }));
    },
    [phase]
  );

  const choiLai = useCallback(() => {
    ai.reset();
    dispatch({ type: 'RESET' });
    setRoundNo((n) => n + 1);
    setPhase(PHASE.CHOOSING);
  }, [ai]);

  return {
    match,
    phase,
    timeLeft,
    playerMove,
    capNhatMove,
    daChot: laMoveHopLe(playerMove), // đã chốt đủ (vẫn sửa được trước khi hết giờ)
    aiMove,
    lastRound,
    choiLai
  };
}
