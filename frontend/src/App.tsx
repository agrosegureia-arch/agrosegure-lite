// frontend/src/App.tsx (TU CÓDIGO ACTUAL + UNA LÍNEA)
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ControlStrip from './components/ControlStrip';
import CropCard from './components/CropCard';
import LivestockCard from './components/LivestockCard';
import WatchCard from './components/WatchCard';
import WeatherCard from './components/WeatherCard';
import NotificationsCard from './components/NotificationsCard';
import WatchModule from './components/WatchModule';
import CropModule from './components/CropModule';
import LivestockModule from './components/LivestockModule';
import Login from './components/Login';
import SetupWizard from './components/SetupWizard'; // <- NUEVA IMPORTACIÓN

export type ViewType = 'dashboard' | 'watch' | 'crop' | 'livestock' | 'reports' | 'analytics';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  const renderDashboard = () => (
    <>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    <div className="h-full flex flex-col">
    <div className="h-3 rounded-full bg-gradient-to-r from-[var(--accent)] to-transparent mb-2"></div>
    <WatchCard onClick={() => setActiveView('watch')} />
    </div>
    <div className="h-full flex flex-col">
    <div className="h-3 rounded-full bg-gradient-to-r from-[var(--accent)] to-transparent mb-2"></div>
    <CropCard onClick={() => setActiveView('crop')} />
    </div>
    <div className="h-full flex flex-col">
    <div className="h-3 rounded-full bg-gradient-to-r from-[var(--accent)] to-transparent mb-2"></div>
    <LivestockCard onClick={() => setActiveView('livestock')} />
    </div>
    </div>
    <div className="mt-6 grid grid-cols-1 gap-6">
    <WeatherCard />
    <NotificationsCard />
    </div>
    </>
  );

  const renderActiveView = () => {
    switch(activeView) {
      case 'dashboard':
        return renderDashboard();
      case 'watch':
        return <WatchModule />;
      case 'crop':
        return <CropModule />;
      case 'livestock':
        return <LivestockModule />;
      case 'reports':
      case 'analytics':
        return <div className="text-center text-2xl font-bold p-10">Module coming soon...</div>;
      default:
        return renderDashboard();
    }
  }

  return (
    <div className="text-gray-200 min-h-screen flex">
    <Sidebar activeView={activeView} setActiveView={setActiveView} />
    <div className="flex-1 flex flex-col">
    <Header />

    {/* BOTÓN DEL WIZARD INTEGRADO - POSICIÓN ESTRATÉGICA */}
    <div className="absolute top-4 right-4 z-20">
    <SetupWizard />
    </div>

    <ControlStrip />
    <main className="flex-1 p-6 overflow-y-auto">
    {renderActiveView()}
    </main>
    <footer className="bg-[var(--bg)] border-t border-[var(--border)] px-6 py-3 flex justify-between items-center text-sm text-[var(--text-muted)]">
    <div className="flex items-center space-x-2">
    <span className="w-3 h-3 bg-[var(--ok)] rounded-full animate-pulse"></span>
    <span>Estado del Sistema: <strong>ÓPTIMO</strong></span>
    </div>
    <span>Última Actualización: 5 seg.</span>
    </footer>
    </div>
    </div>
  );
};

export default App;
