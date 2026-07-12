// ── Server online Lày cỏ (Giai đoạn 2) ─────────────
// - Phòng 2 người qua mã 4 ký tự.
// - Lựa chọn của người chơi GIỮ KÍN Ở SERVER đến khi hết giờ —
//   tuyệt đối không gửi sang client kia trước khi reveal.
// - Server là trọng tài: tự đếm giờ, tự phân xử, client chỉ hiển thị.
// - Mất kết nối: game vẫn chạy, bên rớt mạng không chốt được → thua
//   từng vòng theo luật hết giờ; vào lại phòng bằng key để chơi tiếp.
// - Phục vụ luôn bản build ../lay-co/dist → một cổng duy nhất.

import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { Server } from 'socket.io';
import { resolveRound, laMoveHopLe } from '../lay-co/src/game/round.js';
import { matchReducer, initMatch } from '../lay-co/src/game/match.js';
import * as C from '../lay-co/src/game/constants.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, '..', 'lay-co', 'dist');
const PORT = Number(process.env.PORT ?? 8686);

// Nhịp thời gian — LC_FAST=1 để test tự động chạy nhanh
const FAST = !!process.env.LC_FAST;
const T = {
  COUNTDOWN: FAST ? 400 : C.COUNTDOWN_MS,
  REVEAL: FAST ? 80 : C.REVEAL_MS,
  RESULT: FAST ? 80 : C.RESULT_DELAY_MS,
  SET_END: FAST ? 150 : C.SET_END_MS,
  BAT_DAU: FAST ? 100 : 1500 // chờ trước vòng đầu
};

const app = express();
app.use(express.static(DIST));
app.get(/^\/(?!socket\.io).*/, (_req, res) => res.sendFile(path.join(DIST, 'index.html')));
const httpServer = http.createServer(app);
const io = new Server(httpServer, { cors: { origin: '*' } });

// ── Quản lý phòng ──────────────────────────────────
const rooms = new Map(); // ma → room

const KY_TU = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // bỏ ký tự dễ nhầm
function taoMa() {
  let ma;
  do {
    ma = Array.from({ length: 4 }, () => KY_TU[Math.floor(Math.random() * KY_TU.length)]).join('');
  } while (rooms.has(ma));
  return ma;
}

function taoPhong() {
  const room = {
    ma: taoMa(),
    players: [], // {key, ten, socketId, connected}
    match: initMatch(),
    phase: 'waiting', // waiting | choosing | reveal | ended
    moves: [null, null],
    endsAt: 0,
    rematch: [false, false],
    timers: []
  };
  rooms.set(room.ma, room);
  return room;
}

function datHen(room, fn, ms) {
  room.timers.push(setTimeout(fn, ms));
}
function huyHen(room) {
  room.timers.forEach(clearTimeout);
  room.timers = [];
}
function xoaPhongNeuTrong(room) {
  if (room.players.every((p) => !p.connected)) {
    huyHen(room);
    rooms.delete(room.ma);
  }
}

// ── Vòng chơi (server là trọng tài) ────────────────
function batDauVong(room) {
  if (!rooms.has(room.ma)) return;
  room.phase = 'choosing';
  room.moves = [null, null];
  room.endsAt = Date.now() + T.COUNTDOWN;
  io.to(room.ma).emit('round_start', { endsAt: room.endsAt, match: room.match });
  datHen(room, () => reveal(room), T.COUNTDOWN + 120); // +120ms bù trễ mạng
}

function reveal(room) {
  room.phase = 'reveal';
  const res = resolveRound(room.moves[0], room.moves[1]);
  room.match = matchReducer(room.match, { type: 'ROUND_RESULT', winner: res.winner });
  // Chỉ ĐẾN LÚC NÀY lựa chọn hai bên mới được gửi đi
  io.to(room.ma).emit('reveal', { moves: room.moves, res, match: room.match });

  const sau = T.REVEAL + T.RESULT;
  if (room.match.matchWinner != null) {
    room.phase = 'ended';
    datHen(room, () => io.to(room.ma).emit('match_end', { match: room.match }), sau);
  } else if (room.match.setWinner != null) {
    datHen(room, () => {
      io.to(room.ma).emit('set_end', { match: room.match });
      datHen(room, () => {
        room.match = matchReducer(room.match, { type: 'NEXT_SET' });
        batDauVong(room);
      }, T.SET_END);
    }, sau);
  } else {
    datHen(room, () => batDauVong(room), sau);
  }
}

function batDauTran(room) {
  huyHen(room);
  room.match = initMatch();
  room.rematch = [false, false];
  io.to(room.ma).emit('match_start', {
    players: room.players.map((p) => p.ten),
    match: room.match
  });
  datHen(room, () => batDauVong(room), T.BAT_DAU);
}

// Ảnh chụp trạng thái cho người vào lại giữa trận
function snapshot(room) {
  return {
    players: room.players.map((p) => p.ten),
    match: room.match,
    phase: room.phase,
    endsAt: room.endsAt
  };
}

// ── Socket ─────────────────────────────────────────
io.on('connection', (socket) => {
  socket.on('tao_phong', ({ ten }, cb) => {
    const room = taoPhong();
    const key = Math.random().toString(36).slice(2, 10);
    room.players.push({ key, ten: ten || 'Người chơi 1', socketId: socket.id, connected: true });
    socket.join(room.ma);
    socket.data = { ma: room.ma, idx: 0, key };
    cb?.({ ok: true, ma: room.ma, viTri: 0, key });
  });

  socket.on('vao_phong', ({ ma, ten, key }, cb) => {
    const room = rooms.get(String(ma || '').toUpperCase());
    if (!room) return cb?.({ ok: false, loi: 'Không tìm thấy phòng này' });

    // Vào lại bằng key cũ (mất kết nối giữa trận)
    const cu = room.players.findIndex((p) => key && p.key === key);
    if (cu !== -1) {
      const p = room.players[cu];
      p.socketId = socket.id;
      p.connected = true;
      socket.join(room.ma);
      socket.data = { ma: room.ma, idx: cu, key: p.key };
      socket.to(room.ma).emit('doi_thu_vao_lai');
      return cb?.({ ok: true, ma: room.ma, viTri: cu, key: p.key, snapshot: snapshot(room) });
    }

    if (room.players.length >= 2) return cb?.({ ok: false, loi: 'Phòng đã đủ 2 người' });

    const keyMoi = Math.random().toString(36).slice(2, 10);
    room.players.push({ key: keyMoi, ten: ten || 'Người chơi 2', socketId: socket.id, connected: true });
    socket.join(room.ma);
    socket.data = { ma: room.ma, idx: 1, key: keyMoi };
    cb?.({ ok: true, ma: room.ma, viTri: 1, key: keyMoi });
    batDauTran(room);
  });

  // Nhận lựa chọn — chỉ trong lúc đếm ngược, được sửa đến khi hết giờ
  socket.on('move', ({ move }, cb) => {
    const { ma, idx } = socket.data ?? {};
    const room = rooms.get(ma);
    if (!room || room.phase !== 'choosing' || Date.now() > room.endsAt) {
      return cb?.({ ok: false });
    }
    if (!laMoveHopLe(move) || move.ngon < 0 || move.ngon > C.NGON_MAX || move.ho < 0 || move.ho > C.HO_MAX) {
      return cb?.({ ok: false });
    }
    room.moves[idx] = { ngon: move.ngon, ho: move.ho };
    // Chỉ báo "đã chốt" — KHÔNG gửi nội dung lựa chọn
    socket.to(ma).emit('doi_thu_chot');
    cb?.({ ok: true });
  });

  socket.on('rematch', () => {
    const { ma, idx } = socket.data ?? {};
    const room = rooms.get(ma);
    if (!room || room.phase !== 'ended') return;
    room.rematch[idx] = true;
    socket.to(ma).emit('doi_thu_muon_choi_lai');
    if (room.rematch[0] && room.rematch[1]) batDauTran(room);
  });

  socket.on('disconnect', () => {
    const { ma, idx } = socket.data ?? {};
    const room = rooms.get(ma);
    if (!room) return;
    const p = room.players[idx];
    if (p) p.connected = false;
    // Báo đối thủ; game vẫn chạy — bên rớt mạng không chốt được sẽ
    // thua từng vòng theo luật hết giờ (chờ 15s có thể vào lại).
    socket.to(ma).emit('doi_thu_roi', { choMs: 15000 });
    setTimeout(() => xoaPhongNeuTrong(room), 60000);
  });
});

httpServer.listen(PORT, '0.0.0.0', () => {
  console.log(`Lc server: http://localhost:${PORT} (phòng online + game)`);
});
