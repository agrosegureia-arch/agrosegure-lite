import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Legend, RadarChart, PolarGrid, PolarAngleAxis, Radar, AreaChart, Area } from 'recharts';
import { WarningIcon, ErrorIcon, InfoIcon, TemperatureIcon } from './icons/DashboardIcons';
import { PhIcon, CropIcon } from './icons/CropIcons';
import { MapLayerIcon, ExportIcon, SoilConductivityIcon } from './icons/ModuleIcons';
import { WandIcon } from './icons/EditorIcons';
import { CalendarIcon } from './icons/HeaderIcons';


const ModuleTitle: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => (
    <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">
            <span>AgroSegure </span><span style={{ color: 'var(--accent)' }}>{title}</span>
        </h1>
        <p className="text-sm text-[var(--text-muted)] font-semibold tracking-wider">{subtitle}</p>
    </div>
);
  
const InfoCard: React.FC<{ title: string; children: React.ReactNode, className?: string, titleIcon?: React.ReactNode }> = ({ title, children, className, titleIcon }) => (
    <div className={`module-card p-4 h-full flex flex-col ${className}`}>
        <div className="flex items-center space-x-2 mb-4">
            {titleIcon}
            <h3 className="font-bold text-[var(--text-muted)]">{title}</h3>
        </div>
        <div className="flex-1 flex flex-col">
            {children}
        </div>
    </div>
);

const Recommendation: React.FC<{ icon: React.ReactNode; title: string; reason: string; roi: string; action: string; weatherContext?: string; }> = (props) => (
    <div className="bg-gray-700/50 p-4 rounded-lg border border-gray-600">
        <div className="flex items-start space-x-3 mb-3">
            {props.icon}
            <div>
                <p className="font-bold text-white">{props.title}</p>
                <p className="text-sm text-gray-400">{props.reason}</p>
            </div>
        </div>
        {props.weatherContext && <p className="text-xs text-cyan-300 bg-cyan-900/50 p-2 rounded-md mb-3">{props.weatherContext}</p>}
        <div className="flex justify-between items-center text-sm mb-4">
            <span className="font-semibold text-gray-300">Ahorro Estimado (ROI):</span>
            <span className="font-bold text-[var(--ok)]">{props.roi}</span>
        </div>
        <button className="w-full flex items-center justify-center space-x-2 bg-[var(--accent)] text-gray-900 font-bold py-2 px-3 rounded-md hover:bg-green-600 transition-colors">
            <ExportIcon className="w-5 h-5" />
            <span>{props.action}</span>
        </button>
    </div>
);

const LayerButton: React.FC<{icon: React.ReactNode, label: string, active?: boolean}> = ({icon, label, active}) => (
    <button className={`flex flex-col items-center space-y-1 p-2 rounded-md text-xs w-full transition-colors ${active ? 'bg-green-800/50 text-white' : 'hover:bg-gray-700/50 text-gray-400'}`}>
        {icon}
        <span>{label}</span>
    </button>
);

const LotesMap = () => (
    <div className="grid grid-cols-3 grid-rows-2 gap-2 flex-1 p-2 bg-black/20 rounded-md min-h-[300px]">
        <div className="bg-green-700/80 border border-green-500 rounded flex items-center justify-center text-white font-bold text-sm shadow-lg">Lote 1A</div>
        <div className="bg-yellow-600/80 border border-yellow-400 rounded flex items-center justify-center text-white font-bold text-sm shadow-lg">Lote 1B</div>
        <div className="bg-green-600/80 border border-green-400 rounded flex items-center justify-center text-white font-bold text-sm shadow-lg">Lote 2A</div>
        <div className="bg-green-800/80 border border-green-600 rounded flex items-center justify-center text-white font-bold text-sm shadow-lg">Lote 3A</div>
        <div className="bg-red-700/80 border border-red-500 rounded flex items-center justify-center text-white font-bold text-sm shadow-lg">Lote 3B</div>
        <div className="bg-yellow-700/80 border border-yellow-500 rounded flex items-center justify-center text-white font-bold text-sm shadow-lg">Lote 4A</div>
    </div>
);

const AIPrediction: React.FC<{ icon: React.ReactNode, label: string, value: string, detail?: string }> = ({ icon, label, value, detail }) => (
    <div className="flex items-center space-x-3">
        <div className="text-[var(--accent)]">{icon}</div>
        <div className="flex-1">
            <p className="text-sm text-gray-400">{label}</p>
            <p className="font-bold text-white text-lg">{value}</p>
        </div>
        {detail && <p className="text-xs font-semibold text-orange-400 bg-orange-900/50 px-2 py-1 rounded">{detail}</p>}
    </div>
);

const SystemStatus: React.FC<{ label: string, status: string, color: string }> = ({ label, status, color }) => (
    <div className="flex justify-between items-center text-sm py-2">
        <span className="text-gray-300">{label}</span>
        <div className="flex items-center space-x-2">
            <div className={`w-2.5 h-2.5 rounded-full ${color}`}></div>
            <span className="font-bold text-white">{status}</span>
        </div>
    </div>
);

// --- MOCK DATA ---
const soilMoistureData = [ { name: '20cm', value: 65 }, { name: '40cm', value: 58 }, { name: '60cm', value: 52 } ];
const cropHealthData = [ { name: 'Sano', value: 75 }, { name: 'Estrés Leve', value: 20 }, { name: 'Estrés Severo', value: 5 } ];
const CROP_HEALTH_COLORS = ['#22c55e', '#f59e0b', '#ef4444'];
const nutrientData = [
  { subject: 'Nitrógeno', A: 85, fullMark: 100 }, { subject: 'Fósforo', A: 70, fullMark: 100 },
  { subject: 'Potasio', A: 90, fullMark: 100 }, { subject: 'Magnesio', A: 60, fullMark: 100 },
  { subject: 'Azufre', A: 75, fullMark: 100 },
];
const soilTempData = [
    { hour: '00:00', temp: 18 }, { hour: '04:00', temp: 17 }, { hour: '08:00', temp: 19 },
    { hour: '12:00', temp: 24 }, { hour: '16:00', temp: 26 }, { hour: '20:00', temp: 22 },
];
const phData = [{ name: 'pH', value: 6.8 }];


const CropModule: React.FC = () => {
    return (
      <div>
        <ModuleTitle title="Crop" subtitle="AGRICULTURA DE PRECISIÓN Y RECOMENDACIONES IA" />
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3 flex flex-col gap-6">
                <InfoCard title="Plataforma de Decisión Unificada (Capa NDVI Activa)">
                    <div className="flex flex-col flex-1">
                        <LotesMap />
                        <div className="grid grid-cols-4 gap-2 mt-4">
                            <LayerButton icon={<MapLayerIcon className="w-6 h-6"/>} label="NDVI" active/>
                            <LayerButton icon={<InfoIcon className="w-6 h-6"/>} label="NDRE"/>
                            <LayerButton icon={<SoilConductivityIcon className="w-6 h-6"/>} label="Conductividad"/>
                            <LayerButton icon={<PhIcon />} label="pH"/>
                        </div>
                    </div>
                </InfoCard>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <InfoCard title="Humedad del Suelo (Promedio)">
                         <ResponsiveContainer width="100%" height={200}>
                             <BarChart data={soilMoistureData} layout="vertical" margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
                                <XAxis type="number" hide />
                                <YAxis type="category" dataKey="name" stroke="var(--text-muted)" fontSize={12} width={50} />
                                <Tooltip cursor={{ fill: 'rgba(255, 255, 255, 0.1)'}} contentStyle={{ backgroundColor: 'var(--panel)', border: '1px solid var(--border)'}}/>
                                <Bar dataKey="value" name="Humedad" fill="#38bdf8" background={{ fill: 'rgba(55, 65, 81, 0.5)' }} barSize={20} />
                            </BarChart>
                         </ResponsiveContainer>
                    </InfoCard>
                    <InfoCard title="Estado General de Cultivos">
                        <ResponsiveContainer width="100%" height={200}>
                            <PieChart>
                                <Pie data={cropHealthData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={40} outerRadius={60} fill="#8884d8" paddingAngle={5}>
                                    {cropHealthData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={CROP_HEALTH_COLORS[index % CROP_HEALTH_COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: 'var(--panel)', border: '1px solid var(--border)'}}/>
                                <Legend iconSize={10} wrapperStyle={{fontSize: "12px", lineHeight: "1.5"}}/>
                            </PieChart>
                        </ResponsiveContainer>
                    </InfoCard>
                     <InfoCard title="Balance de Nutrientes (N-P-K)">
                         <ResponsiveContainer width="100%" height={200}>
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={nutrientData}>
                                <PolarGrid stroke="rgba(255, 255, 255, 0.2)" />
                                <PolarAngleAxis dataKey="subject" stroke="var(--text-muted)" fontSize={11} />
                                <Tooltip contentStyle={{ backgroundColor: 'var(--panel)', border: '1px solid var(--border)'}} />
                                <Radar name="Nivel" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </InfoCard>
                     <InfoCard title="Temperatura del Suelo (24h)">
                         <ResponsiveContainer width="100%" height={200}>
                             <AreaChart data={soilTempData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                                <XAxis dataKey="hour" stroke="var(--text-muted)" fontSize={11} />
                                <YAxis stroke="var(--text-muted)" fontSize={11} />
                                <Tooltip contentStyle={{ backgroundColor: 'var(--panel)', border: '1px solid var(--border)'}} />
                                <defs><linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4}/><stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/></linearGradient></defs>
                                <Area type="monotone" dataKey="temp" name="Temp" stroke="#f59e0b" fill="url(#tempGradient)" />
                            </AreaChart>
                         </ResponsiveContainer>
                     </InfoCard>
                     <InfoCard title="Nivel de pH del Suelo">
                        <div className="flex flex-col items-center justify-center h-full">
                             <p className="text-5xl font-bold text-green-400">{phData[0].value.toFixed(1)}</p>
                             <p className="text-sm font-semibold text-[var(--ok)]">ÓPTIMO</p>
                             <div className="w-full bg-gray-700 rounded-full h-2.5 mt-4">
                                <div className="bg-gradient-to-r from-red-500 via-green-500 to-blue-500 h-2.5 rounded-full" style={{ width: `100%` }}></div>
                                <div className="relative h-0 w-full flex justify-center">
                                    <div className="h-4 w-1 bg-white rounded-full -translate-y-3" style={{ marginLeft: `${(phData[0].value - 4) / 6 * 100}%` }}></div>
                                </div>
                             </div>
                        </div>
                    </InfoCard>
                    <InfoCard title="Estado de Sistemas Inteligentes">
                         <div className="flex flex-col justify-around h-full">
                            <SystemStatus label="Sistema de Riego" status="AUTOMÁTICO" color="bg-cyan-400" />
                            <SystemStatus label="Monitoreo Satelital" status="ACTIVO" color="bg-[var(--ok)]" />
                            <SystemStatus label="Red de Sensores" status="OPERATIVA" color="bg-[var(--ok)]" />
                            <SystemStatus label="Alertas IA" status="ACTIVAS" color="bg-[var(--warn)] animate-pulse" />
                        </div>
                    </InfoCard>
                 </div>
            </div>
            
            <div className="lg:col-span-1 flex flex-col gap-6">
                <InfoCard title="Recomendaciones IA">
                    <div className="space-y-4">
                        <Recommendation 
                            icon={<WarningIcon className="text-[var(--warn)] mt-1"/>} 
                            title="Activar Riego en Lote 5B"
                            reason="Estrés hídrico detectado por sensores."
                            roi="$45 / ha"
                            action="Programar Riego"
                        />
                        <Recommendation 
                            icon={<ErrorIcon className="text-[var(--danger)] mt-1"/>} 
                            title="Aplicar 120kg/ha de N en Lote 3A"
                            reason="Deficiencia detectada en imagen satelital."
                            roi="$70 / ha"
                            action="Generar Mapa de Aplicación"
                            weatherContext="VENTANA ÓPTIMA: No aplicar hoy (viento > 15km/h). Recomendado: Mañana 08:00-11:00."
                        />
                    </div>
                </InfoCard>
                 <InfoCard title="Análisis Predictivo IA" titleIcon={<WandIcon />}>
                     <div className="space-y-5">
                         <AIPrediction icon={<CropIcon />} label="Predicción de Rendimiento" value="10.5 ton/ha" detail="+3% vs. semana ant." />
                         <AIPrediction icon={<WarningIcon />} label="Riesgo de Plagas/Enfermedades" value="Medio" detail="Roya (Lote 3B)" />
                         <AIPrediction icon={<CalendarIcon />} label="Ventana Óptima de Cosecha" value="15-22 Dic" />
                     </div>
                </InfoCard>
            </div>
        </div>
      </div>
    );
};
  
export default CropModule;