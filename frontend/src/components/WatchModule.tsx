import React, { useState } from 'react';
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { ErrorIcon, WarningIcon, InfoIcon } from './icons/DashboardIcons';
import { WandIcon } from './icons/EditorIcons';
import { DroneStatusIcon, ExpandIcon, ShrinkIcon } from './icons/ModuleIcons';
import { SearchIcon } from './icons/HeaderIcons';
import { StreamPlaceholderIcon } from './icons/MediaIcons';

const ModuleTitle: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => (
  <div className="mb-6">
    <h1 className="text-2xl font-bold text-white">
      <span>AgroSegure </span><span style={{ color: 'var(--accent)' }}>{title}</span>
    </h1>
    <p className="text-sm text-[var(--text-muted)] font-semibold tracking-wider">{subtitle}</p>
  </div>
);

const EventHistory: React.FC = () => {
    const events = [
        { type: 'CRÍTICO', desc: 'Persona detectada en perímetro restringido', time: 'hace 2 min', icon: <ErrorIcon className="text-red-500" /> },
        { type: 'ALTO', desc: 'Vehículo desconocido en acceso principal', time: 'hace 15 min', icon: <ErrorIcon className="text-orange-500" /> },
        { type: 'MEDIO', desc: 'Cerca Virtual Cruzada - Perímetro Sur', time: 'hace 45 min', icon: <WarningIcon className="text-yellow-500" /> },
        { type: 'BAJO', desc: 'Animal silvestre detectado en cultivo', time: 'hace 1 hora', icon: <InfoIcon className="text-sky-500" /> },
    ];
    return (
        <div className="module-card p-4 flex-1 flex flex-col">
            <h3 className="font-bold text-[var(--text-muted)] mb-4">Historial de Eventos</h3>
            <div className="relative mb-4">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input type="text" placeholder="Buscar evento..." className="bg-gray-700/50 w-full pl-9 pr-3 py-1.5 rounded-md text-sm focus:ring-2 focus:ring-[var(--accent)] outline-none" />
            </div>
            <div className="space-y-3 overflow-y-auto pr-2">
                {events.map((event, i) => (
                    <div key={i} className="flex items-start space-x-3 text-xs">
                        {event.icon}
                        <div className="flex-1">
                            <p className="font-semibold text-gray-300">{event.desc}</p>
                            <p className="text-gray-500">{event.type}</p>
                        </div>
                        <p className="text-gray-500 whitespace-nowrap">{event.time}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

const DroneControl: React.FC = () => (
    <div className="module-card p-4">
        <h3 className="font-bold text-[var(--text-muted)] mb-4">Control de Drones</h3>
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <DroneStatusIcon className="w-6 h-6 text-cyan-400" />
                    <div>
                        <p className="font-bold text-white">Drone #1</p>
                        <p className="text-xs text-[var(--ok)] font-semibold">Verificando Alerta</p>
                    </div>
                </div>
                <div>
                    <p className="text-xs text-gray-400">Batería</p>
                    <p className="font-bold text-white text-right">78%</p>
                </div>
            </div>
            <div className="relative rounded-lg overflow-hidden group aspect-video bg-black/20 flex items-center justify-center">
                <StreamPlaceholderIcon className="w-12 h-12 text-gray-600" />
            </div>
        </div>
    </div>
);

const CameraView: React.FC<{ id: string, title: string, onFullscreen: () => void, isSelected?: boolean, onClick?: () => void, isThumbnail?: boolean }> = ({ id, title, onFullscreen, isSelected, onClick, isThumbnail }) => {
    return (
      <div 
        className={`relative rounded-lg overflow-hidden group aspect-video bg-black/20 flex items-center justify-center border transition-all duration-300 ${isSelected ? 'border-[var(--accent)]' : 'border-[var(--border)]'} ${onClick ? 'cursor-pointer' : ''}`}
        onClick={onClick}
      >
        <StreamPlaceholderIcon className={`${isThumbnail ? 'w-8 h-8' : 'w-12 h-12'} text-gray-600`} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-2 left-3 text-white">
          <p className={`font-bold ${isThumbnail ? 'text-sm' : 'text-base'}`}>{title}</p>
          <div className="flex items-center text-xs space-x-1">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
              <span>LIVE</span>
          </div>
        </div>
        {!isThumbnail && (
            <button 
                onClick={onFullscreen} 
                className="absolute top-2 right-2 bg-black/50 p-1.5 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                title="Ver en pantalla completa"
            >
                <ExpandIcon className="w-5 h-5" />
            </button>
        )}
      </div>
    );
};

const alertData = [
    { time: '24h ago', alerts: 0 }, { time: '20h', alerts: 0 }, { time: '16h', alerts: 1 },
    { time: '12h', alerts: 1 }, { time: '8h', alerts: 0 }, { time: '4h', alerts: 2 }, { time: 'Now', alerts: 1 },
];
  
const eventsByCameraData = [
    { name: 'CAM 1', events: 8 }, { name: 'CAM 2', events: 12 }, { name: 'CAM 3', events: 5 }, { name: 'CAM 4', events: 2 },
];

const WatchModule: React.FC = () => {
  const [showImageStudio, setShowImageStudio] = useState(false);
  const [fullscreenCamera, setFullscreenCamera] = useState<string | null>(null);

  const cameraFeeds = [
    { id: 'cam1', title: 'CAM 1 - Perímetro Norte' },
    { id: 'cam2', title: 'CAM 2 - Acceso Principal' },
    { id: 'cam3', title: 'CAM 3 - Galpón Oeste' },
    { id: 'cam4', title: 'CAM 4 - Bebedero Central' },
  ];
  
  const [selectedCameraId, setSelectedCameraId] = useState(cameraFeeds[0].id);

  if (showImageStudio) {
    return <ImageStudio onBack={() => setShowImageStudio(false)} />;
  }

  const selectedCamera = cameraFeeds.find(c => c.id === selectedCameraId);
  const otherCameras = cameraFeeds.filter(c => c.id !== selectedCameraId);

  return (
    <div>
      <ModuleTitle title="Watch" subtitle="CENTRO DE MONITOREO Y SEGURIDAD INTELIGENTE" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content: Camera Grid */}
        <div className="lg:col-span-2">
            <div className="module-card p-4 h-full flex flex-col">
                {/* Main Viewer */}
                {selectedCamera && (
                    <CameraView 
                        key={selectedCamera.id}
                        id={selectedCamera.id} 
                        title={selectedCamera.title}
                        onFullscreen={() => setFullscreenCamera(selectedCamera.id)} 
                    />
                )}
                
                {/* Thumbnails */}
                <div className="grid grid-cols-3 gap-4 mt-4">
                    {otherCameras.slice(0,3).map(cam => (
                        <CameraView 
                            key={cam.id}
                            id={cam.id} 
                            title={cam.title}
                            onFullscreen={() => {}} 
                            isThumbnail={true}
                            onClick={() => setSelectedCameraId(cam.id)}
                        />
                    ))}
                </div>

                {/* Activity Analysis Charts */}
                <div className="mt-6">
                    <h3 className="font-bold text-[var(--text-muted)] mb-4 text-lg">Análisis de Actividad</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-black/20 p-4 rounded-lg">
                            <h4 className="font-semibold text-sm text-gray-400 mb-2">Alertas en las últimas 24h</h4>
                            <ResponsiveContainer width="100%" height={150}>
                                <AreaChart data={alertData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
                                    <XAxis dataKey="time" stroke="var(--text-muted)" fontSize={11} />
                                    <YAxis stroke="var(--text-muted)" fontSize={11} allowDecimals={false} />
                                    <Tooltip contentStyle={{ backgroundColor: 'var(--panel)', border: '1px solid var(--border)'}} />
                                    <defs><linearGradient id="alertGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#ef4444" stopOpacity={0.4}/><stop offset="95%" stopColor="#ef4444" stopOpacity={0}/></linearGradient></defs>
                                    <Area type="monotone" dataKey="alerts" name="Alertas" stroke="#ef4444" fill="url(#alertGradient)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="bg-black/20 p-4 rounded-lg">
                            <h4 className="font-semibold text-sm text-gray-400 mb-2">Eventos por Cámara</h4>
                             <ResponsiveContainer width="100%" height={150}>
                                <BarChart data={eventsByCameraData} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                                    <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                                    <YAxis stroke="var(--text-muted)" fontSize={12} allowDecimals={false}/>
                                    <Tooltip cursor={{ fill: 'rgba(255, 255, 255, 0.1)'}} contentStyle={{ backgroundColor: 'var(--panel)', border: '1px solid var(--border)'}}/>
                                    <Bar dataKey="events" name="Nº de Eventos" fill="#f59e0b" background={{ fill: 'rgba(55, 65, 81, 0.5)' }} barSize={25} />
                                </BarChart>
                             </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Sidebar: Drones, Events, Actions */}
        <div className="flex flex-col space-y-6">
          <DroneControl />
          <EventHistory />
          <button onClick={() => setShowImageStudio(true)} className="w-full bg-[var(--accent)] text-gray-900 font-bold py-3 px-4 rounded-lg flex items-center justify-center space-x-2 hover:bg-green-600 transition-colors">
              <WandIcon />
              <span>Analizar Imagen con IA</span>
           </button>
        </div>
      </div>
      
      {/* Fullscreen Modal */}
      {fullscreenCamera && (
        <div className="fullscreen-viewer">
          <div className="relative w-full h-full max-w-7xl flex items-center justify-center">
            <div className="absolute top-0 right-0 z-10 p-2">
               <button 
                  onClick={() => setFullscreenCamera(null)} 
                  className="bg-black/50 p-2 rounded-full text-white hover:bg-black/80 transition-colors"
                  title="Salir de pantalla completa"
                >
                  <ShrinkIcon className="w-6 h-6" />
               </button>
            </div>
            
            <div className="w-full h-full flex items-center justify-center">
                <StreamPlaceholderIcon className="w-2/3 h-2/3 text-gray-600" />
            </div>
            
            <div className="absolute bottom-0 left-0 p-4 bg-gradient-to-t from-black/80 to-transparent w-full rounded-b-lg">
                <p className="font-bold text-xl text-white">{cameraFeeds.find(c => c.id === fullscreenCamera)?.title}</p>
                <div className="flex items-center text-sm space-x-1 text-white">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                    <span>LIVE</span>
                </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WatchModule;
