import React from 'react';
import ModuleCard from './ModuleCard';
import { CameraIcon, ShieldExclamationIcon } from './icons/DashboardIcons';
import { StreamPlaceholderIcon } from './icons/MediaIcons';
import { GeofenceIcon } from './icons/ModuleIcons';

interface WatchCardProps {
    onClick: () => void;
}

const WatchCard: React.FC<WatchCardProps> = ({ onClick }) => {
  return (
    <ModuleCard 
        title="Watch" 
        subtitle="SEGURIDAD INTELIGENTE CON IA"
        onClick={onClick}
    >
      <div className="h-full flex flex-col flex-1">
        <div className="relative rounded-lg overflow-hidden mb-4 flex-1 bg-black/20 flex items-center justify-center min-h-[150px]">
            <StreamPlaceholderIcon className="text-gray-600" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-2 left-3 text-white">
                <p className="font-bold text-lg">Perímetro Norte</p>
                <div className="flex items-center text-sm space-x-1">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                    <span>LIVE</span>
                </div>
            </div>
        </div>
        <div className="space-y-4">
            <div className="flex items-center justify-between text-sm bg-black/20 p-3 rounded-md">
                <div className="flex items-center space-x-2 text-[var(--text-muted)]">
                    <CameraIcon />
                    <span>Cámaras Activas</span>
                </div>
                <span className="font-bold text-white">4</span>
            </div>
            <div className="flex items-center justify-between text-sm bg-black/20 p-3 rounded-md">
                <div className="flex items-center space-x-2 text-[var(--text-muted)]">
                    <GeofenceIcon className="w-5 h-5" />
                    <span>Geocercas Activas</span>
                </div>
                <span className="font-bold text-white">2</span>
            </div>
            <div className="flex items-center justify-between text-sm bg-black/20 p-3 rounded-md">
                <div className="flex items-center space-x-2 text-[var(--text-muted)]">
                    <ShieldExclamationIcon />
                    <span>Alertas de Seguridad (24h)</span>
                </div>
                <span className="font-bold text-[var(--warn)]">3</span>
            </div>
        </div>
      </div>
    </ModuleCard>
  );
};

export default WatchCard;