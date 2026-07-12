import { useState } from 'react';
import { loadSettings, saveSettings } from './utils/storage.js';
import HomePage from './pages/HomePage.jsx';
import GamePage from './pages/GamePage.jsx';
import OnlinePage from './pages/OnlinePage.jsx';
import RulesPage from './pages/RulesPage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';
import PrivacyPage from './pages/PrivacyPage.jsx';

// ── Router đơn giản bằng state ─────────────────────
// target: 'web' (mặc định) | 'fbinstant' (bản Facebook Instant Games)
export default function App({ target = 'web' } = {}) {
  const [page, setPage] = useState(() =>
    location.pathname === '/privacy' ? 'privacy' : 'home'
  );
  const [settings, setSettings] = useState(loadSettings);

  const onSaveSettings = (patch) => setSettings(saveSettings(patch));

  switch (page) {
    case 'game':
      return <GamePage settings={settings} onExit={() => setPage('home')} onRules={() => setPage('rules')} />;
    case 'online':
      return <OnlinePage settings={settings} onExit={() => setPage('home')} onRules={() => setPage('rules')} />;
    case 'rules':
      return <RulesPage nav={setPage} />;
    case 'settings':
      return <SettingsPage settings={settings} onSaveSettings={onSaveSettings} nav={setPage} />;
    case 'privacy':
      return <PrivacyPage nav={setPage} />;
    default:
      return <HomePage settings={settings} onSaveSettings={onSaveSettings} nav={setPage} target={target} />;
  }
}
