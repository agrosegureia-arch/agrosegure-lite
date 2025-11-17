import React from 'react';
import ModuleCard from './ModuleCard';
import { WarningIcon } from './icons/DashboardIcons';
import { NitrogenIcon } from './icons/CropIcons';


interface CropCardProps {
    onClick: () => void;
}

const CropCard: React.FC<CropCardProps> = ({ onClick }) => {
  return (
    <ModuleCard title="Crop" subtitle="AGRICULTURA DE PRECISIÓN" onClick={onClick}>
        <div className="h-full flex flex-col justify-between">
            <div>
                <h3 className="text-[var(--text-muted)] font-semibold mb-2 text-sm">Recomendación IA Prioritaria</h3>
                <div className="bg-sky-900/50 border border-sky-500/50 p-3 rounded-lg text-sm mb-4">
                    <div className="flex items-start space-x-2">
                        <NitrogenIcon className="text-sky-400 w-5 h-5 mt-0.5 flex-shrink-0" />
                        <div>
                            <p className="font-semibold text-white">Aplicar Nitrógeno en Lote 3A.</p>
                            <p className="text-sky-300 text-xs">Ahorro estimado (ROI): $70/ha.</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-center mt-8">
                <div className="bg-black/20 p-3 rounded-md">
                    <p className="text-sm text-[var(--text-muted)]">Salud Vegetal</p>
                    <p className="text-2xl font-bold text-[var(--ok)]">94%</p>
                </div>
                <div className="bg-black/20 p-3 rounded-md">
                    <p className="text-sm text-[var(--text-muted)]">Humedad Suelo</p>
                    <p className="text-2xl font-bold text-cyan-400">58%</p>
                </div>
            </div>
        </div>
    </ModuleCard>
  );
};

export default CropCard;