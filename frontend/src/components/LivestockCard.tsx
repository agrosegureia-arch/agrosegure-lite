import React from 'react';
import ModuleCard from './ModuleCard';

interface LivestockCardProps {
    onClick: () => void;
}

const LivestockCard: React.FC<LivestockCardProps> = ({ onClick }) => {
  return (
    <ModuleCard title="Livestock" subtitle="MANEJO GANADERO Y SALUD" onClick={onClick}>
        <div className="flex flex-col h-full justify-between">
            <div className="mb-6">
                <h3 className="text-[var(--text-muted)] font-semibold mb-2 text-sm">Estado del Rodeo</h3>
                <div className="grid grid-cols-3 gap-2 text-center mb-4">
                    <div className="bg-black/20 p-2 rounded">
                        <p className="text-xs text-[var(--text-muted)]">Saludable</p>
                        <p className="text-xl font-bold text-[var(--ok)]">92%</p>
                    </div>
                    <div className="bg-black/20 p-2 rounded">
                        <p className="text-xs text-[var(--text-muted)]">Observación</p>
                        <p className="text-xl font-bold text-[var(--warn)]">6%</p>
                    </div>
                    <div className="bg-black/20 p-2 rounded">
                        <p className="text-xs text-[var(--text-muted)]">Alerta</p>
                        <p className="text-xl font-bold text-[var(--danger)]">2%</p>
                    </div>
                </div>
            </div>
            
            <div className="bg-[var(--danger)]/20 border border-[var(--danger)]/50 p-3 rounded-lg text-sm">
                <p className="font-semibold text-white">Alerta Crítica: Fiebre alta - ID 485</p>
                <p className="text-red-300 text-xs">Revisión veterinaria urgente requerida.</p>
            </div>
        </div>
    </ModuleCard>
  );
};

export default LivestockCard;