import { NGUOI, MAY } from '../game/constants.js';

// ── Banner kết quả nhanh của 1 vòng ────────────────
export default function RoundResult({ round, tenDoiThu = 'Máy' }) {
  let noiDung;

  if (round.timeout === NGUOI || round.timeout === 'both') {
    noiDung = (
      <span className="text-tho font-bold">⏱ Hết giờ — chưa chốt, bạn thua vòng này!</span>
    );
  } else if (round.timeout === MAY) {
    noiDung = (
      <span className="text-vang font-bold">⏱ {tenDoiThu} hết giờ — bạn thắng vòng này!</span>
    );
  } else if (round.thongSinh) {
    noiDung = <span className="text-vang font-bold">🤝 Thồng sinh — cả hai cùng đúng, hòa!</span>;
  } else if (round.winner === NGUOI) {
    noiDung = (
      <span className="pat-ma inline-block text-vang font-extrabold text-lg">🐴 Pắt mạ! Bạn hô đúng!</span>
    );
  } else if (round.winner != null) {
    noiDung = <span className="text-tho font-bold">{tenDoiThu} pắt mạ — hô đúng rồi!</span>;
  } else {
    noiDung = <span className="text-kem/80 font-semibold">Không ai đúng — chơi tiếp!</span>;
  }

  return (
    <div className="fade-up bg-cham-dam/95 border border-kem/20 rounded-2xl px-4 py-2 text-center shadow-lg">
      {noiDung}
    </div>
  );
}
