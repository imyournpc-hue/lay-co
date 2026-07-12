import { AiPlayer } from './AiPlayer.js';
import { NGON_MAX } from '../constants.js';

const rand = (n) => Math.floor(Math.random() * (n + 1)); // 0..n

// ── AI mức Dễ: ra tay hoàn toàn ngẫu nhiên ─────────
// Xòe ngẫu nhiên 0–5 ngón, đoán đối phương ngẫu nhiên 0–5,
// hô = ngón mình + đoán (luôn nằm trong khoảng hợp lệ).
export class EasyAi extends AiPlayer {
  chooseMove() {
    const ngon = rand(NGON_MAX);
    const doan = rand(NGON_MAX);
    return { ngon, ho: ngon + doan };
  }
}
