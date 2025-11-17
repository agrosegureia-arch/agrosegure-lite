import React from 'react';
import { DashboardIcon, ReportsIcon, AnalyticsIcon, DroneIcon, AlarmIcon } from './icons/SidebarIcons';
import { ViewType } from '../App';
import { CameraIcon } from './icons/DashboardIcons';
import { LivestockIcon } from './icons/LivestockIcons';
import { CropIcon } from './icons/CropIcons';

interface SidebarProps {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
}

const NavItem: React.FC<{
  viewName: ViewType;
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  icon: React.ReactNode;
  label: string;
}> = ({ viewName, activeView, setActiveView, icon, label }) => {
  const isActive = activeView === viewName;
  return (
    <button
      onClick={() => setActiveView(viewName)}
      className={`flex items-center w-full space-x-3 px-4 py-3 rounded-lg font-semibold transition-colors ${
        isActive
          ? 'bg-gray-700/50 text-white'
          : 'text-gray-400 hover:bg-gray-700/50 hover:text-white'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  return (
    <aside className="w-[260px] bg-[var(--panel)] p-6 border-r border-[var(--border)] hidden lg:flex flex-col">
      <div className="flex items-center justify-center space-x-3 mb-10">
        <img 
          src="/logo.png" 
          alt="Agrosegure Logo" 
          className="w-[150px] h-auto"
        />
      </div>

      <nav className="flex-1 space-y-2">
        <p className="text-gray-500 text-xs font-bold uppercase tracking-wider px-4">PANEL</p>
        <NavItem viewName="dashboard" activeView={activeView} setActiveView={setActiveView} icon={<DashboardIcon />} label="Dashboard" />
        <NavItem viewName="watch" activeView={activeView} setActiveView={setActiveView} icon={<CameraIcon className='w-6 h-6'/>} label="AgroSegure Watch" />
        <NavItem viewName="crop" activeView={activeView} setActiveView={setActiveView} icon={<CropIcon />} label="AgroSegure Crop" />
        <NavItem viewName="livestock" activeView={activeView} setActiveView={setActiveView} icon={<LivestockIcon />} label="AgroSegure Livestock" />
        <NavItem viewName="reports" activeView={activeView} setActiveView={setActiveView} icon={<ReportsIcon />} label="Reports" />
        <NavItem viewName="analytics" activeView={activeView} setActiveView={setActiveView} icon={<AnalyticsIcon />} label="Analytics" />

        <p className="text-gray-500 text-xs font-bold uppercase tracking-wider px-4 pt-6">ACCIONES RÁPIDAS</p>
        <button className="flex items-center w-full space-x-3 px-4 py-3 text-gray-400 hover:bg-gray-700/50 rounded-lg hover:text-white transition-colors">
          <DroneIcon />
          <span>Patrullaje por Drone</span>
        </button>
        <button className="flex items-center w-full space-x-3 px-4 py-3 text-gray-400 hover:bg-gray-700/50 rounded-lg hover:text-white transition-colors">
          <AlarmIcon />
          <span>Activar Alarmas</span>
        </button>
      </nav>

      <div className="mt-auto">
        <div className="bg-green-900/50 border border-green-500/50 text-green-300 p-4 rounded-lg text-center">
          <p className="font-bold">Plataforma IA Agropecuaria</p>
          <p className="text-xs">Potenciada por Gemini & YOLOv8</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

