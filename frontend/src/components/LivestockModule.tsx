import React from 'react';
import { ResponsiveContainer, AreaChart, Area, Tooltip, PieChart, Pie, Cell, Legend, BarChart, Bar, XAxis, YAxis } from 'recharts';
import { ErrorIcon, WarningIcon, InfoIcon, TemperatureIcon } from './icons/DashboardIcons';
import { HeartRateIcon } from './icons/LivestockIcons';
import { RuminantIcon } from './icons/ModuleIcons';
import { StreamPlaceholderIcon } from './icons/MediaIcons';

const ModuleTitle: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => (
    <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">
            <span>AgroSegure </span><span style={{ color: 'var(--accent)' }}>{title}</span>
        </h1>
        <p className="text-sm text-[var(--text-muted)] font-semibold tracking-wider">{subtitle}</p>
    </div>
);

const InfoCard: React.FC<{ title: string; children: React.ReactNode, className?: string }> = ({ title, children, className }) => (
    <div className={`module-card p-4 h-full flex flex-col ${className}`}>
        <h3 className="font-bold text-[var(--text-muted)] mb-4">{title}</h3>
        <div className="flex-1 flex flex-col">
            {children}
        </div>
    </div>
);

const herdData = [
    { name: 'Saludable', value: 118 },
    { name: 'Observación', value: 2 },
    { name: 'Alerta', value: 1 },
];
const HERD_COLORS = ['#22c55e', '#f59e0b', '#ef4444'];

const activityDistributionData = [
    { name: 'Pastando', value: 65 },
    { name: 'Rumiando', value: 25 },
    { name: 'Descansando', value: 20 },
    { name: 'Moviéndose', value: 11 },
];

const HerdSummary: React.FC = () => (
   <div className="h-full w-full flex flex-col">
        <div className="h-[180px]">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie data={herdData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={45} outerRadius={65} fill="#8884d8" paddingAngle={5}>
                        {herdData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={HERD_COLORS[index % HERD_COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: 'var(--panel)', border: '1px solid var(--border)'}}/>
                    <Legend iconSize={10} wrapperStyle={{fontSize: "12px", lineHeight: "1.5"}} verticalAlign="bottom" />
                </PieChart>
            </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-2 gap-2 text-center mt-4 text-sm">
             <div className="bg-black/20 p-2 rounded">
                <p className="text-xs text-pink-400">En Celo</p>
                <p className="text-lg font-bold text-white">8</p>
            </div>
             <div className="bg-black/20 p-2 rounded">
                <p className="text-xs text-cyan-400">Fuera de Cerca</p>
                <p className="text-lg font-bold text-white">1</p>
            </div>
        </div>
   </div>
);

const activityData = [ { name: '24h', value: 10 }, { name: '20h', value: 12 }, { name: '16h', value: 8 }, { name: '12h', value: 15 }, { name: '8h', value: 11 }, { name: '4h', value: 9 }, { name: 'Now', value: 13 }];

const AnimalDetail: React.FC = () => (
    <div className="flex-1 flex flex-col space-y-4">
        <div className="flex items-center space-x-3">
             <div className="w-12 h-12 rounded-full bg-gray-600 flex-shrink-0"></div>
             <div>
                <p className="font-bold text-white text-lg">Animal ID 485 <span className="text-xs text-red-400">(SELECCIONADO)</span></p>
                <p className="text-xs text-gray-400">Potrero: Lote 4</p>
             </div>
        </div>
        <div className="space-y-3">
            <VitalSign icon={<TemperatureIcon />} label="Temperatura" value="40.2°C" status="bg-[var(--danger)]" />
            <VitalSign icon={<HeartRateIcon />} label="Ritmo Cardíaco" value="105 lpm" status="bg-[var(--warn)]" />
            <VitalSign icon={<RuminantIcon className="w-5 h-5" />} label="Rumia" value="25 min/h" status="bg-[var(--danger)]" />
        </div>
        <div className="flex-1 h-24">
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activityData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                  <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', fontSize: '10px' }} itemStyle={{ color: '#e6edf3' }} labelStyle={{ color: '#8aa0b3' }}/>
                  <defs>
                    <linearGradient id="colorActivity" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="value" stroke="#38bdf8" fill="url(#colorActivity)" strokeWidth={2} name="Actividad"/>
                </AreaChart>
              </ResponsiveContainer>
        </div>
    </div>
);

const VitalSign: React.FC<{ icon: React.ReactNode; label: string; value: string; status: string }> = ({ icon, label, value, status }) => (
     <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-2">
            <div className="text-gray-400">{icon}</div>
            <span className="font-semibold text-gray-300">{label}</span>
        </div>
        <div className="flex items-center space-x-2">
            <span className="font-bold text-white">{value}</span>
            <div className={`w-2.5 h-2.5 rounded-full ${status}`}></div>
        </div>
    </div>
);

const LivestockModule: React.FC = () => {
    return (
        <div>
            <ModuleTitle title="Livestock" subtitle="MANEJO GANADERO CON MONITOREO DE SALUD Y GPS" />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <InfoCard title="Ubicación y Rutas GPS en Tiempo Real">
                        <div className="w-full h-[70vh] rounded-md bg-black/20 flex items-center justify-center relative text-[var(--text-muted)]">
                           <p>Simulación de Mapa de Rodeo con Cercas Virtuales</p>
                            <div className="absolute top-3 left-3 bg-gray-900/80 text-gray-200 text-xs font-bold px-2 py-1 rounded-full border border-gray-700">
                                121 Animales Monitoreados
                            </div>
                        </div>
                    </InfoCard>
                </div>

                <div className="lg:col-span-1 flex flex-col gap-6">
                     <InfoCard title="Resumen del Rodeo">
                         <HerdSummary/>
                     </InfoCard>
                     <InfoCard title="Detalles del Animal Seleccionado">
                        <AnimalDetail />
                     </InfoCard>
                </div>

                <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
                     <InfoCard title="Alertas Veterinarias Accionables">
                         <div className="space-y-3">
                            <p className="flex items-start space-x-2 text-sm"><ErrorIcon className="text-[var(--danger)] flex-shrink-0 mt-0.5"/><span><strong>Vaca#45 cojera grado 2:</strong> Revisar pata trasera derecha.</span></p>
                            <p className="flex items-start space-x-2 text-sm"><WarningIcon className="text-[var(--warn)] flex-shrink-0 mt-0.5"/><span><strong>Lote 4:</strong> Cambiar a nuevo potrero (pastura al 30%).</span></p>
                             <p className="flex items-start space-x-2 text-sm"><ErrorIcon className="text-[var(--danger)] flex-shrink-0 mt-0.5"/><span><strong>Temperatura elevada en 5 animales:</strong> Posible brote infeccioso.</span></p>
                            <p className="flex items-start space-x-2 text-sm"><InfoIcon className="text-cyan-400 flex-shrink-0 mt-0.5"/><span><strong>Vaca#12 en parto:</strong> Monitorear y mover a área de maternidad.</span></p>
                        </div>
                    </InfoCard>
                     <InfoCard title="Cámara en Vivo - Bebedero Sector B">
                        <div className="w-full h-full min-h-[150px] rounded-md bg-black/20 flex items-center justify-center relative">
                           <StreamPlaceholderIcon className="text-gray-600" />
                        </div>
                    </InfoCard>
                    <InfoCard title="Distribución de Actividad del Rodeo">
                        <ResponsiveContainer width="100%" height="100%">
                             <BarChart data={activityDistributionData} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-muted)" fontSize={12} />
                                <Tooltip cursor={{ fill: 'rgba(255, 255, 255, 0.1)'}} contentStyle={{ backgroundColor: 'var(--panel)', border: '1px solid var(--border)'}}/>
                                <Bar dataKey="value" name="Nº de Animales" fill="#8884d8" background={{ fill: '#374151' }} barSize={30} />
                            </BarChart>
                         </ResponsiveContainer>
                    </InfoCard>
                </div>

            </div>
        </div>
    );
};

export default LivestockModule;