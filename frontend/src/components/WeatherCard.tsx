import React, { useState } from 'react';
import ModuleCard from './ModuleCard';
import { TemperatureIcon, HumidityIcon, WindIcon, ChevronDownIcon } from './icons/DashboardIcons';
import WeatherDashboard from './WeatherDashboard';

const WeatherCard: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleOpen = () => setIsOpen(!isOpen);

    return (
        <div className="flex flex-col">
             <div onClick={toggleOpen} className="cursor-pointer">
                <ModuleCard 
                    title="Variables" 
                    accentTitle="Climáticas" 
                    subtitle="ESTADO DEL TIEMPO EN TIEMPO REAL - CLICK PARA EXPANDIR" 
                    showPrefix={false}
                >
                    <div className="flex justify-between items-center">
                        <div className="grid grid-cols-3 gap-8">
                            <div className="flex items-center space-x-2">
                                <TemperatureIcon className="text-[var(--warn)] w-6 h-6" />
                                <div>
                                    <p className="text-sm text-[var(--text-muted)]">Temperatura</p>
                                    <p className="font-bold text-lg">24°C</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-2">
                                <HumidityIcon className="text-sky-400 w-6 h-6" />
                                <div>
                                    <p className="text-sm text-[var(--text-muted)]">Humedad</p>
                                    <p className="font-bold text-lg">65%</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-2">
                                <WindIcon className="text-purple-400 w-6 h-6" />
                                <div>
                                    <p className="text-sm text-[var(--text-muted)]">Viento</p>
                                    <p className="font-bold text-lg">12 km/h</p>
                                </div>
                            </div>
                        </div>
                        <ChevronDownIcon className={`w-6 h-6 text-[var(--text-muted)] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                    </div>
                </ModuleCard>
            </div>
            
            <div className={`weather-content ${isOpen ? 'open' : ''}`}>
               <div className="mt-[-1px]">
                  <WeatherDashboard />
               </div>
            </div>
        </div>
    );
};

export default WeatherCard;