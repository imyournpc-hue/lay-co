// ── Test tự động chế độ online: 2 bot chơi trọn 1 trận ──
// Chạy: LC_FAST=1 PORT=8787 node index.js &  rồi  node test-online.mjs
import { io } from 'socket.io-client';
import assert from 'node:assert';

const URL = `http://localhost:${process.env.PORT ?? 8787}`;
const A = io(URL);
const B = io(URL);

let soVong = 0;
let soSetEnd = 0;
let thayPacPan = false;

const hetGio = setTimeout(() => {
  console.error('✗ Quá 20s chưa xong trận — FAIL');
  process.exit(1);
}, 20000);

function ketThuc(match) {
  clearTimeout(hetGio);
  try {
    // A luôn hô đúng → A thắng mọi vòng → 2 hiệp pạc pản → thắng trận
    assert.equal(match.matchWinner, 0, 'A phải thắng trận');
    assert.deepEqual(match.hiepThang, [2, 0]);
    assert.ok(soVong >= 4, `phải có ít nhất 4 vòng (có ${soVong})`);
    assert.equal(soSetEnd, 1, 'set_end phát 1 lần (hiệp cuối vào thẳng match_end)');
    assert.ok(thayPacPan, 'phải phát hiện pạc pản');
    console.log(`✓ Trận online hoàn chỉnh: ${soVong} vòng, pạc pản OK, A thắng 2-0`);
    process.exit(0);
  } catch (e) {
    console.error('✗', e.message);
    process.exit(1);
  }
}

// Bot A: xòe 0, hô 0 (luôn đúng vì B cũng xòe 0) — thắng tuyệt đối
A.on('round_start', () => A.emit('move', { move: { ngon: 0, ho: 0 } }));
// Bot B: xòe 0, hô 5 (luôn sai)
B.on('round_start', () => B.emit('move', { move: { ngon: 0, ho: 5 } }));

A.on('reveal', ({ res }) => {
  soVong++;
  assert.equal(res.tong, 0);
  assert.equal(res.winner, 0);
});
A.on('set_end', ({ match }) => {
  soSetEnd++;
  if (match.pacPan) thayPacPan = true;
});
A.on('match_end', ({ match }) => {
  if (match.pacPan) thayPacPan = true;
  ketThuc(match);
});

// Kiểm tra GIỮ KÍN: trước reveal không sự kiện nào chứa move của đối thủ
B.on('doi_thu_chot', (data) => {
  assert.equal(data, undefined, 'doi_thu_chot không được kèm dữ liệu lựa chọn');
});

A.emit('tao_phong', { ten: 'BotA' }, (r) => {
  assert.ok(r.ok);
  console.log('· Phòng:', r.ma);
  B.emit('vao_phong', { ma: r.ma, ten: 'BotB' }, (r2) => assert.ok(r2.ok));
});
