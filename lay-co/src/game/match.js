import { QUE_BAT_DAU, QUE_THANG_HIEP, HIEP_THANG_TRAN } from './constants.js';

// ── Reducer trạng thái TRẬN đấu (thuần, không dính React) ──
//
// state = {
//   que          : [số que bên 0, số que bên 1]
//   hiepThang    : [số hiệp đã thắng của bên 0, bên 1]
//   thangTrongHiep: [số vòng thắng trong hiệp hiện tại] — để phát hiện pạc pản
//   hiep         : hiệp thứ mấy (1–3)
//   setWinner    : ai vừa thắng hiệp (null nếu hiệp chưa xong)
//   pacPan       : hiệp vừa xong có phải "pạc pản" (bên thua không thắng vòng nào)
//   matchWinner  : ai thắng cả trận (null nếu chưa)
// }

export function initMatch() {
  return {
    que: [QUE_BAT_DAU, QUE_BAT_DAU],
    hiepThang: [0, 0],
    thangTrongHiep: [0, 0],
    hiep: 1,
    setWinner: null,
    pacPan: false,
    matchWinner: null
  };
}

export function matchReducer(state, action) {
  switch (action.type) {
    // Kết thúc 1 vòng: winner = 0 | 1 | null (hòa / không ai đúng → giữ nguyên)
    case 'ROUND_RESULT': {
      const w = action.winner;
      if (w == null || state.matchWinner != null) return state;
      const l = 1 - w;

      const que = [...state.que];
      que[w] += 1;
      que[l] -= 1;

      const thangTrongHiep = [...state.thangTrongHiep];
      thangTrongHiep[w] += 1;

      let { hiepThang, setWinner, pacPan, matchWinner } = state;
      if (que[w] >= QUE_THANG_HIEP) {
        // Thắng hiệp. "Pạc pản" = bên thua trắng, không thắng vòng nào trong hiệp.
        hiepThang = [...state.hiepThang];
        hiepThang[w] += 1;
        setWinner = w;
        pacPan = thangTrongHiep[l] === 0;
        if (hiepThang[w] >= HIEP_THANG_TRAN) matchWinner = w;
      }
      return { ...state, que, thangTrongHiep, hiepThang, setWinner, pacPan, matchWinner };
    }

    // Sang hiệp mới: reset que 2–2
    case 'NEXT_SET':
      return {
        ...state,
        que: [QUE_BAT_DAU, QUE_BAT_DAU],
        thangTrongHiep: [0, 0],
        hiep: state.hiep + 1,
        setWinner: null,
        pacPan: false
      };

    // Chơi lại từ đầu
    case 'RESET':
      return initMatch();

    default:
      return state;
  }
}
