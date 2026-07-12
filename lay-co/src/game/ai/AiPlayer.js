// ── Interface chung cho mọi mức AI ─────────────────
// Mức AI mới chỉ cần extends AiPlayer và cài chooseMove().
//
// history: mảng bản ghi mỗi vòng
//   { nguoi: {ngon, ho} | null, may: {ngon, ho}, winner: 0|1|null }
// Mức Khó (sau này) sẽ dùng history để thống kê thói quen ra tay
// VÀ thói quen đoán của người chơi để bắt bài ("pắt mạ").

export class AiPlayer {
  constructor() {
    this.history = [];
  }

  /** Trả về nước đi { ngon: 0–5, ho: 0–10 }. Lớp con bắt buộc cài đặt. */
  // eslint-disable-next-line no-unused-vars
  chooseMove() {
    throw new Error('AiPlayer.chooseMove() chưa được cài đặt');
  }

  /** Ghi nhận kết quả 1 vòng để học (mức Khó dùng) */
  observe(record) {
    this.history.push(record);
  }

  /** Xóa trí nhớ khi bắt đầu trận mới */
  reset() {
    this.history = [];
  }
}
