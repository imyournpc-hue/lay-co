import { useCallback, useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import * as C from '../game/constants.js';
import { laMoveHopLe } from '../game/round.js';
import { initMatch } from '../game/match.js';
import { PHASE } from './useGameLoop.js';

// ── Hook chơi online: nói chuyện với server, phơi ra
// trạng thái CÙNG HÌNH DẠNG với useGameLoop để GameScreen dùng chung.
// Mọi dữ liệu từ server được CHUẨN HÓA về góc nhìn "mình là bên 0".

const swap = (a) => [a[1], a[0]];
const lat = (v) => (v == null ? null : 1 - v);

function chuanHoaMatch(m, vt) {
  if (vt === 0) return m;
  return {
    ...m,
    que: swap(m.que),
    hiepThang: swap(m.hiepThang),
    thangTrongHiep: swap(m.thangTrongHiep),
    setWinner: lat(m.setWinner),
    matchWinner: lat(m.matchWinner)
  };
}

function chuanHoaRes(r, vt) {
  if (vt === 0) return r;
  return {
    ...r,
    dung: swap(r.dung),
    winner: lat(r.winner),
    timeout: r.timeout === 'both' ? 'both' : lat(r.timeout)
  };
}

// URL server: cùng origin khi được node server phục vụ;
// khi chạy vite dev (cổng 5173) thì trỏ sang cổng 8686.
function serverUrl() {
  const env = import.meta.env.VITE_SERVER_URL;
  if (env) return env;
  if (location.port === '5173') return `http://${location.hostname}:8686`;
  return undefined; // cùng origin
}

export function useOnlineGame() {
  // ── phòng ──
  const [giaiDoan, setGiaiDoan] = useState('menu'); // menu | cho | choi
  const [maPhong, setMaPhong] = useState(null);
  const [loi, setLoi] = useState(null);
  const [tenDoiThu, setTenDoiThu] = useState('Đối thủ');
  const [doiThuChot, setDoiThuChot] = useState(false);
  const [doiThuRoi, setDoiThuRoi] = useState(false);
  const [doiThuMuonChoiLai, setDoiThuMuonChoiLai] = useState(false);
  const [dangChoRematch, setDangChoRematch] = useState(false);

  // ── game (hình dạng giống useGameLoop) ──
  const [match, setMatch] = useState(initMatch);
  const [phase, setPhase] = useState(PHASE.CHOOSING);
  const [timeLeft, setTimeLeft] = useState(C.COUNTDOWN_MS);
  const [playerMove, setPlayerMove] = useState({ ngon: null, doan: null, ho: null });
  const [aiMove, setAiMove] = useState(null); // nước của đối thủ (chỉ có sau reveal)
  const [lastRound, setLastRound] = useState(null);

  const socketRef = useRef(null);
  const viTriRef = useRef(0);
  const endsAtRef = useRef(0);
  const tenMinhRef = useRef('');

  // ── kết nối + lắng nghe sự kiện ──
  useEffect(() => {
    const url = serverUrl();
    const socket = url ? io(url) : io();
    socketRef.current = socket;

    socket.on('connect_error', () => setLoi('Không kết nối được server. Server đã bật chưa?'));

    socket.on('match_start', ({ players, match: m }) => {
      const vt = viTriRef.current;
      setTenDoiThu(players[1 - vt] || 'Đối thủ');
      setMatch(chuanHoaMatch(m, vt));
      setPhase(PHASE.CHOOSING);
      setTimeLeft(C.COUNTDOWN_MS);
      setPlayerMove({ ngon: null, doan: null, ho: null });
      setAiMove(null);
      setLastRound(null);
      setDangChoRematch(false);
      setDoiThuMuonChoiLai(false);
      setGiaiDoan('choi');
    });

    socket.on('round_start', ({ endsAt, match: m }) => {
      endsAtRef.current = endsAt;
      setMatch(chuanHoaMatch(m, viTriRef.current));
      setPhase(PHASE.CHOOSING);
      setPlayerMove({ ngon: null, doan: null, ho: null });
      setAiMove(null);
      setLastRound(null);
      setDoiThuChot(false);
    });

    socket.on('reveal', ({ moves, res, match: m }) => {
      const vt = viTriRef.current;
      const mv = vt === 0 ? moves : swap(moves);
      const r = chuanHoaRes(res, vt);
      setAiMove(mv[1]);
      setLastRound({ moves: mv, ...r });
      setMatch(chuanHoaMatch(m, vt));
      setPhase(PHASE.REVEALING);
      setTimeout(() => setPhase((p) => (p === PHASE.REVEALING ? PHASE.RESULT : p)), C.REVEAL_MS);
    });

    socket.on('set_end', ({ match: m }) => {
      setMatch(chuanHoaMatch(m, viTriRef.current));
      setPhase(PHASE.SET_END);
    });

    socket.on('match_end', ({ match: m }) => {
      setMatch(chuanHoaMatch(m, viTriRef.current));
      setPhase(PHASE.MATCH_END);
    });

    socket.on('doi_thu_chot', () => setDoiThuChot(true));
    socket.on('doi_thu_roi', () => setDoiThuRoi(true));
    socket.on('doi_thu_vao_lai', () => setDoiThuRoi(false));
    socket.on('doi_thu_muon_choi_lai', () => setDoiThuMuonChoiLai(true));

    return () => socket.disconnect();
  }, []);

  // ── đồng hồ đếm ngược theo endsAt của server ──
  useEffect(() => {
    if (giaiDoan !== 'choi' || phase !== PHASE.CHOOSING) return;
    const iv = setInterval(() => {
      setTimeLeft(Math.max(0, endsAtRef.current - Date.now()));
    }, 100);
    return () => clearInterval(iv);
  }, [giaiDoan, phase]);

  // ── hành động ──
  const taoPhong = useCallback((ten) => {
    tenMinhRef.current = ten;
    setLoi(null);
    socketRef.current.emit('tao_phong', { ten }, (r) => {
      if (!r?.ok) return setLoi(r?.loi ?? 'Không tạo được phòng');
      viTriRef.current = r.viTri;
      setMaPhong(r.ma);
      setGiaiDoan('cho');
    });
  }, []);

  const vaoPhong = useCallback((ma, ten) => {
    tenMinhRef.current = ten;
    setLoi(null);
    socketRef.current.emit('vao_phong', { ma, ten }, (r) => {
      if (!r?.ok) return setLoi(r?.loi ?? 'Không vào được phòng');
      viTriRef.current = r.viTri;
      setMaPhong(r.ma);
      setGiaiDoan('cho'); // match_start sẽ chuyển sang 'choi'
    });
  }, []);

  // Cập nhật lựa chọn — gửi lên server mỗi khi đủ (ngon, ho); được sửa đến hết giờ
  const capNhatMove = useCallback(
    (patch) => {
      if (phase !== PHASE.CHOOSING) return;
      setPlayerMove((m) => {
        const moi = { ...m, ...patch };
        if (laMoveHopLe(moi)) {
          socketRef.current.emit('move', { move: { ngon: moi.ngon, ho: moi.ho } });
        }
        return moi;
      });
    },
    [phase]
  );

  const choiLai = useCallback(() => {
    setDangChoRematch(true);
    socketRef.current.emit('rematch');
  }, []);

  return {
    // hình dạng chung với useGameLoop (cho GameScreen)
    g: { match, phase, timeLeft, playerMove, capNhatMove, aiMove, lastRound },
    // trạng thái phòng
    giaiDoan, maPhong, loi, tenDoiThu,
    doiThuChot, doiThuRoi, doiThuMuonChoiLai, dangChoRematch,
    taoPhong, vaoPhong, choiLai
  };
}
