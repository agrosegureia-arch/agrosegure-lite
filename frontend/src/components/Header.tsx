import React, { useState, useEffect } from 'react';
import { SearchIcon, BellIcon, SettingsIcon, UserIcon, SensorIcon, RaspberryPiIcon, ClockIcon } from './icons/HeaderIcons';
import { CameraIcon } from './icons/DashboardIcons';
import { DroneIcon } from './icons/SidebarIcons';

const Header: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timerId);
  }, []);

  const formattedTime = currentTime.toLocaleTimeString('es-AR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  return (
    <header className="bg-[var(--panel)] border-b border-[var(--border)] px-6 py-4 flex items-center justify-between">
      {/* Left Group */}
      <div className="flex items-center space-x-6">
        {/* Search Bar */}
        <div className="relative w-full max-w-xs">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar..."
            className="bg-gray-600 text-white w-full pl-10 pr-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          />
        </div>

        {/* Time Display */}
        <div className="flex items-center space-x-4 bg-gray-900/50 px-4 py-1.5 rounded-full">
            <div className="flex items-center space-x-2" title="Hora Actual">
                <ClockIcon className="text-cyan-400 h-4 w-4" />
                <span className="font-semibold text-gray-300 tabular-nums">
                    {formattedTime}
                </span>
            </div>
        </div>
      </div>

      {/* Right Group */}
      <div className="flex items-center space-x-8">
        {/* Connected Devices */}
        <div className="flex items-center space-x-4">
            <span className="text-sm font-semibold text-gray-400">Dispositivos:</span>
            <div className="flex items-center space-x-3 text-gray-300">
                <div className="flex items-center space-x-1.5" title="Raspberry Pi Conectado">
                    <RaspberryPiIcon />
                    <span className="w-2 h-2 bg-[var(--warn)] rounded-full animate-pulse"></span>
                </div>
                <CameraIcon className="h-6 w-6" />
                <SensorIcon />
                <DroneIcon />
            </div>
        </div>
      
        <div className="flex items-center space-x-4">
            <button className="text-gray-400 hover:text-white transition-colors">
              <BellIcon />
            </button>
            <button className="text-gray-400 hover:text-white transition-colors" title="Configuraciones">
              <SettingsIcon />
            </button>
            <button className="text-gray-400 hover:text-white transition-colors" title="Iniciar Sesión">
              <UserIcon />
            </button>
        </div>
      </div>
    </header>
  );
};

export default Header;