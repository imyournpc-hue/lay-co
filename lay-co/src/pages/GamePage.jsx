import { useMemo } from 'react';
import { createAi } from '../game/ai/index.js';
import { useGameLoop, PHASE } from '../hooks/useGameLoop.js';
import GameScreen from '../components/GameScreen.jsx';

// ── Chơi với máy: dùng GameScreen chung + useGameLoop ──
export default function GamePage({ settings, onExit, onRules }) {
  const ai = useMemo(() => createAi(settings.aiLevel), [settings.aiLevel]);
  const g = useGameLoop(ai);

  return (
    <GameScreen
      g={g}
      settings={settings}
      tenDoiThu="Máy"
      emojiDoiThu="🤖"
      phuDoiThu={g.phase === PHASE.CHOOSING ? 'đang nghĩ…' : ''}
      onExit={onExit}
      onRules={onRules}
      onChoiLai={g.choiLai}
    />
  );
}
