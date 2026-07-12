import { EasyAi } from './EasyAi.js';

// ── Danh mục mức AI ────────────────────────────────
// Thêm mức mới: viết class extends AiPlayer rồi đăng ký vào đây.
export const AI_LEVELS = {
  de: {
    id: 'de',
    ten: 'Dễ',
    moTa: 'Máy ra tay ngẫu nhiên',
    coSan: true,
    create: () => new EasyAi()
  },
  kho: {
    id: 'kho',
    ten: 'Khó',
    moTa: 'Máy thống kê thói quen ra tay và đoán của bạn để bắt bài (sắp có)',
    coSan: false, // TODO: cài đặt HardAi dựa trên this.history
    create: () => new EasyAi() // tạm dùng Dễ nếu bị gọi
  }
};

export function createAi(levelId) {
  const lv = AI_LEVELS[levelId] ?? AI_LEVELS.de;
  return lv.create();
}
