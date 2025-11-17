import React from 'react';
import { AlarmIcon, DroneIcon } from './icons/SidebarIcons';
import { CalendarIcon, MapPinIcon } from './icons/HeaderIcons';

const ControlStrip: React.FC = () => {
    const formattedDate = new Date().toLocaleDateString('es-AR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
    });

    return (
        <div className="bg-[var(--bg)] px-6 py-2 border-b border-[var(--border)] flex items-center justify-between text-sm">
            <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-3">
                    <label htmlFor="alarm-timer" className="font-semibold text-gray-300">Alarma Automática:</label>
                    <select id="alarm-timer" className="bg-gray-700 text-white rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]">
                        <option>5 min</option>
                        <option>10 min</option>
                        <option>15 min</option>
                        <option>20 min</option>
                    </select>
                </div>
                 <div className="flex items-center space-x-3">
                    <span className="font-semibold text-gray-300">Watch Intelligent:</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--accent)]"></div>
                    </label>
                </div>
                <div className="flex items-center space-x-4 bg-gray-900/50 px-4 py-1.5 rounded-full">
                    <div className="flex items-center space-x-2" title="Ubicación Actual">
                        <MapPinIcon className="text-cyan-400 h-4 w-4" />
                        <span className="font-semibold text-gray-300">Rosario, AR</span>
                    </div>
                    <div className="w-px h-4 bg-gray-600"></div>
                    <div className="flex items-center space-x-2" title="Fecha Actual">
                        <CalendarIcon className="text-cyan-400 h-4 w-4" />
                        <span className="font-semibold text-gray-300 tabular-nums">
                            {formattedDate}
                        </span>
                    </div>
                </div>
            </div>
            <div className="flex items-center space-x-2">
                <button className="flex items-center space-x-2 bg-red-800/50 hover:bg-red-700/50 text-red-200 font-semibold px-3 py-1.5 rounded-md transition-colors">
                    <AlarmIcon />
                    <span>Activar Alarma</span>
                </button>
                 <button className="flex items-center space-x-2 bg-blue-800/50 hover:bg-blue-700/50 text-blue-200 font-semibold px-3 py-1.5 rounded-md transition-colors">
                    <DroneIcon />
                    <span>Patrullar Drone</span>
                </button>
            </div>
        </div>
    );
};

export default ControlStrip;