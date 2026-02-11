import { useState } from 'react';
import { useKonamiCode } from './hooks/useKonamiCode';
import { ToastProvider } from './components/Toast';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';

function AppContent() {
  const [page, setPage] = useState<'landing' | 'dashboard'>('landing');
  const godMode = useKonamiCode();

  if (page === 'landing') {
    return <LandingPage onLaunch={() => setPage('dashboard')} />;
  }

  return <Dashboard onGoHome={() => setPage('landing')} godMode={godMode} />;
}

export default function App() {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  );
}
