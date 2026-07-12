import { useState } from 'react';
import { NGUOI, MAY } from '../game/constants.js';
import { PHASE } from '../hooks/useGameLoop.js';
import GameHud from './GameHud.jsx';
import OpponentBar from './OpponentBar.jsx';
import RevealArea from './RevealArea.jsx';
import ChopstickScore from './ChopstickScore.jsx';
import InputDoanNgon from './InputDoanNgon.jsx';
import InputHoSo from './InputHoSo.jsx';
import QuickRulesModal from './QuickRulesModal.jsx';

// Overlay kết thúc hiệp: hiện pạc pản rồi TỰ ĐỘNG sang hiệp mới
function SetEndOverlay({ match, tenDoiThu }) {
  const taThang = match.setWinner === NGUOI;
  return (
    <div className="fixed inset-0 z-40 bg-black/75 flex flex-col items-center justify-center gap-3 p-6 text-center">
      <div className="fade-up text-2xl font-extrabold">
        {taThang ? '🎉 Bạn thắng hiệp ' : `😤 ${tenDoiThu} thắng hiệp `}
        {match.hiep}!
      </div>
      {match.pacPan && (
        <div className="pat-ma bg-tho text-kem font-extrabold text-xl rounded-2xl px-5 py-2.5 border-2 border-vang shadow-xl">
          PẠC PẢN! {taThang ? tenDoiThu : 'Bạn'} thua trắng 0 que
        </div>
      )}
      <div className="text-kem/70 text-sm">
        Tỉ số hiệp: Bạn {match.hiepThang[NGUOI]} – {match.hiepThang[MAY]} {tenDoiThu}
      </div>
      <div className="text-kem/50 text-xs animate-pulse">Sang hiệp mới…</div>
    </div>
  );
}

// Overlay kết thúc trận
function MatchEndOverlay({ match, tenDoiThu, onChoiLai, onExit, dangChoRematch, doiThuMuonChoiLai }) {
  const taThang = match.matchWinner === NGUOI;
  return (
    <div className="fixed inset-0 z-40 bg-black/85 flex flex-col items-center justify-center gap-4 p-8 text-center">
      <div className="text-6xl">{taThang ? '🏆' : '🐴'}</div>
      <div className="fade-up text-3xl font-extrabold">
        {taThang ? 'Bạn thắng trận!' : `${tenDoiThu} thắng trận!`}
      </div>
      <div className="text-kem/70">
        Tỉ số hiệp: Bạn {match.hiepThang[NGUOI]} – {match.hiepThang[MAY]} {tenDoiThu}
      </div>
      {doiThuMuonChoiLai && !dangChoRematch && (
        <div className="text-vang text-sm animate-pulse">{tenDoiThu} muốn chơi lại!</div>
      )}
      <div className="w-full max-w-xs space-y-2.5 pt-2">
        <button className="btn-main bg-tho text-kem" onClick={onChoiLai} disabled={dangChoRematch}>
          {dangChoRematch ? '⏳ Chờ đối thủ đồng ý…' : '🔄 Chơi lại'}
        </button>
        <button className="btn-main bg-cham border border-kem/25" onClick={onExit}>
          Về menu
        </button>
      </div>
    </div>
  );
}

// ── Màn hình chơi DÙNG CHUNG cho chế độ máy và online ──
// g: object trạng thái game (từ useGameLoop hoặc useOnlineGame) gồm
//    { match, phase, timeLeft, playerMove, capNhatMove, aiMove, lastRound }
export default function GameScreen({
  g,
  settings,
  tenDoiThu = 'Máy',
  emojiDoiThu = '🤖',
  phuDoiThu = '',
  thongBao = null,
  onExit,
  onRules,
  onChoiLai,
  dangChoRematch = false,
  doiThuMuonChoiLai = false
}) {
  const [moLuat, setMoLuat] = useState(false);
  const dangChon = g.phase === PHASE.CHOOSING;
  // 2 chế độ ra tay chỉ là 2 lớp nhập liệu, cùng quy về {ngon, ho}
  const Input = settings.inputMode === 'ho' ? InputHoSo : InputDoanNgon;

  return (
    <div className="h-dvh max-w-md mx-auto flex flex-col px-3 pb-3">
      <GameHud hiep={g.match.hiep} onExit={onExit} onHelp={() => setMoLuat(true)} />
      <OpponentBar
        que={g.match.que[MAY]}
        hiepThang={g.match.hiepThang[MAY]}
        ten={tenDoiThu}
        emoji={emojiDoiThu}
        phu={phuDoiThu}
      />

      {thongBao && (
        <div className="fade-up text-center text-xs bg-tho/80 rounded-xl py-1.5 px-3 mb-1">{thongBao}</div>
      )}

      <RevealArea
        phase={g.phase}
        timeLeft={g.timeLeft}
        aiMove={g.aiMove}
        lastRound={g.lastRound}
        tenDoiThu={tenDoiThu}
      />

      {/* que đũa của mình + chấm hiệp */}
      <div className="flex items-center justify-between px-1 py-2">
        <div className="flex items-center gap-2">
          <div className="font-bold">Bạn</div>
          <div className="flex gap-1">
            {[0, 1].map((i) => (
              <div
                key={i}
                className={`w-2.5 h-2.5 rounded-full ${
                  i < g.match.hiepThang[NGUOI] ? 'bg-vang' : 'border border-kem/30'
                }`}
              />
            ))}
          </div>
        </div>
        <ChopstickScore count={g.match.que[NGUOI]} />
      </div>

      {/* khu vực ra tay — khóa khi không trong lúc đếm ngược */}
      <div className={`rounded-2xl bg-cham/60 border border-kem/10 p-3 ${dangChon ? '' : 'opacity-50'}`}>
        <Input move={g.playerMove} onChange={g.capNhatMove} disabled={!dangChon} />
      </div>

      {moLuat && <QuickRulesModal onClose={() => setMoLuat(false)} onXemDayDu={onRules} />}
      {g.phase === PHASE.SET_END && <SetEndOverlay match={g.match} tenDoiThu={tenDoiThu} />}
      {g.phase === PHASE.MATCH_END && (
        <MatchEndOverlay
          match={g.match}
          tenDoiThu={tenDoiThu}
          onChoiLai={onChoiLai}
          onExit={onExit}
          dangChoRematch={dangChoRematch}
          doiThuMuonChoiLai={doiThuMuonChoiLai}
        />
      )}
    </div>
  );
}
