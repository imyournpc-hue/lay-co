// ── Test logic game thuần (chạy: npm run test:game) ──
import assert from 'node:assert';
import { resolveRound } from '../src/game/round.js';
import { matchReducer, initMatch } from '../src/game/match.js';
import { createAi } from '../src/game/ai/index.js';

let ok = 0;
const t = (ten, fn) => { fn(); ok++; console.log('✓', ten); };

// ── resolveRound ──
t('pắt mạ: bên 0 hô đúng tổng', () => {
  const r = resolveRound({ ngon: 2, ho: 5 }, { ngon: 3, ho: 7 });
  assert.equal(r.tong, 5); assert.equal(r.winner, 0); assert.equal(r.thongSinh, false);
});
t('thồng sinh: cả hai cùng đúng → hòa', () => {
  const r = resolveRound({ ngon: 2, ho: 5 }, { ngon: 3, ho: 5 });
  assert.equal(r.winner, null); assert.equal(r.thongSinh, true);
});
t('không ai đúng (hô trùng nhau nhưng sai) → không ai được điểm', () => {
  const r = resolveRound({ ngon: 2, ho: 9 }, { ngon: 3, ho: 9 });
  assert.equal(r.winner, null); assert.equal(r.thongSinh, false);
});
t('hết giờ chưa chốt → thua vòng', () => {
  const r = resolveRound(null, { ngon: 3, ho: 5 });
  assert.equal(r.winner, 1); assert.equal(r.timeout, 0);
});

// ── match reducer: que, hiệp, pạc pản, trận ──
t('thắng vòng → chuyển 1 que', () => {
  const s = matchReducer(initMatch(), { type: 'ROUND_RESULT', winner: 0 });
  assert.deepEqual(s.que, [3, 1]);
});
t('hòa → không mất que', () => {
  const s = matchReducer(initMatch(), { type: 'ROUND_RESULT', winner: null });
  assert.deepEqual(s.que, [2, 2]);
});
t('gom 4 que → thắng hiệp + pạc pản khi đối thủ thua trắng', () => {
  let s = initMatch();
  s = matchReducer(s, { type: 'ROUND_RESULT', winner: 0 }); // 3-1
  s = matchReducer(s, { type: 'ROUND_RESULT', winner: 0 }); // 4-0
  assert.equal(s.setWinner, 0); assert.equal(s.pacPan, true);
  assert.deepEqual(s.hiepThang, [1, 0]); assert.equal(s.matchWinner, null);
});
t('đối thủ có thắng vòng trong hiệp → không pạc pản', () => {
  let s = initMatch();
  s = matchReducer(s, { type: 'ROUND_RESULT', winner: 1 }); // 1-3
  s = matchReducer(s, { type: 'ROUND_RESULT', winner: 0 }); // 2-2
  s = matchReducer(s, { type: 'ROUND_RESULT', winner: 0 }); // 3-1
  s = matchReducer(s, { type: 'ROUND_RESULT', winner: 0 }); // 4-0
  assert.equal(s.setWinner, 0); assert.equal(s.pacPan, false);
});
t('NEXT_SET reset que 2-2, tăng hiệp', () => {
  let s = initMatch();
  s = matchReducer(s, { type: 'ROUND_RESULT', winner: 0 });
  s = matchReducer(s, { type: 'ROUND_RESULT', winner: 0 });
  s = matchReducer(s, { type: 'NEXT_SET' });
  assert.deepEqual(s.que, [2, 2]); assert.equal(s.hiep, 2); assert.equal(s.setWinner, null);
});
t('thắng 2 hiệp → thắng trận', () => {
  let s = initMatch();
  for (const _ of [1, 2]) {
    s = matchReducer(s, { type: 'ROUND_RESULT', winner: 0 });
    s = matchReducer(s, { type: 'ROUND_RESULT', winner: 0 });
    if (s.matchWinner == null) s = matchReducer(s, { type: 'NEXT_SET' });
  }
  assert.equal(s.matchWinner, 0);
});

// ── AI Dễ: 1000 nước đi đều hợp lệ ──
t('EasyAi luôn ra nước hợp lệ', () => {
  const ai = createAi('de');
  for (let i = 0; i < 1000; i++) {
    const m = ai.chooseMove();
    assert.ok(m.ngon >= 0 && m.ngon <= 5);
    assert.ok(m.ho >= m.ngon && m.ho <= m.ngon + 5);
  }
});

console.log(`\nTất cả ${ok} test đạt ✅`);
