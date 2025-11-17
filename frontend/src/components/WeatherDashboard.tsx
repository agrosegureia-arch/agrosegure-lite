import React, { useState, useEffect } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { MapPinIcon } from './icons/HeaderIcons';
import { CloudIcon, WindIcon, UvIcon, HumidityIcon, PressureIcon, VisibilityIcon, SunriseIcon, SunsetIcon, WindArrowIcon } from './icons/DashboardIcons';
import { PartlyCloudyIcon, StormIcon, RainyIcon, SunnyIcon, CloudyIcon } from './icons/WeatherIcons';

// --- MOCK DATA (Simulating SMN API) ---
const currentWeatherData = {
    location: 'Rosario, Santa Fe, Argentina',
    temp: 24,
    condition: 'Parcialmente Nublado',
    conditionIcon: <CloudIcon className="w-16 h-16 text-white" />,
    feelsLike: 25,
    high: 28,
    low: 18,
    humidity: 65,
    pressure: 1012,
    visibility: 10, // in km
    dewPoint: 17,
    wind: { speed: 12, direction: 'NNE', deg: 22.5 },
    uvIndex: 5,
    sunrise: '07:30',
    sunset: '18:45',
};

const hourlyForecastData = [
    { time: 'Ahora', temp: 24, precip: 10 }, { time: '14:00', temp: 26, precip: 5 },
    { time: '15:00', temp: 28, precip: 5 }, { time: '16:00', temp: 27, precip: 10 },
    { time: '17:00', temp: 26, precip: 15 }, { time: '18:00', temp: 24, precip: 20 },
    { time: '19:00', temp: 22, precip: 25 }, { time: '20:00', temp: 21, precip: 15 },
    { time: '21:00', temp: 20, precip: 10 }, { time: '22:00', temp: 19, precip: 5 },
];

const weeklyForecastData = [
    { day: 'MAÑANA', icon: <PartlyCloudyIcon />, high: 27, low: 17 },
    { day: 'MIÉ', icon: <RainyIcon />, high: 22, low: 15 },
    { day: 'JUE', icon: <SunnyIcon />, high: 25, low: 16 },
    { day: 'VIE', icon: <SunnyIcon />, high: 28, low: 18 },
    { day: 'SÁB', icon: <CloudyIcon />, high: 26, low: 19 },
    { day: 'DOM', icon: <StormIcon />, high: 23, low: 16 },
];


// --- Sub-components ---

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{`Hora: ${label}`}</p>
          <p className="tooltip-item">Temp: <span>{`${payload[0].value}°C`}</span></p>
          <p className="tooltip-item">Precip: <span>{`${payload[1].value}%`}</span></p>
        </div>
      );
    }
    return null;
};

const InfoBlock: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-gray-800/50 p-4 rounded-lg h-full">
        <h3 className="text-sm font-bold text-[var(--text-muted)] uppercase tracking-wider mb-4">{title}</h3>
        {children}
    </div>
);

// --- Main Component ---
const WeatherDashboard: React.FC = () => {
    const [coords, setCoords] = useState({ lat: -32.94682, lon: -60.63932 }); // Default: Rosario

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setCoords({
                        lat: position.coords.latitude,
                        lon: position.coords.longitude,
                    });
                },
                (error) => {
                    console.error("Error getting geolocation: ", error);
                    // Fallback to default Rosario coordinates if permission is denied or fails
                }
            );
        }
    }, []);

    const uvPercentage = (currentWeatherData.uvIndex / 11) * 100;
    
    const { lat, lon } = coords;
    const bbox = `${lon - 0.02},${lat - 0.01},${lon + 0.02},${lat + 0.01}`;
    const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`;
    
    return (
        <div className="bg-[var(--panel)] border border-[var(--border)] rounded-b-lg p-6 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* --- LEFT COLUMN: Current & Map --- */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-gray-800/50 p-4 rounded-lg">
                        <div className="flex items-center space-x-2 mb-4">
                            <MapPinIcon className="text-cyan-400 h-5 w-5" />
                            <h2 className="font-bold">{currentWeatherData.location}</h2>
                        </div>
                        <div className="flex justify-between items-center">
                             <div>
                                <p className="text-6xl font-bold">{currentWeatherData.temp}°</p>
                                <p className="font-semibold text-[var(--text-primary)]">{currentWeatherData.condition}</p>
                                <p className="text-sm text-[var(--text-muted)]">
                                    <span>Max: {currentWeatherData.high}°</span>
                                    <span className="mx-2">/</span>
                                    <span>Min: {currentWeatherData.low}°</span>
                                </p>
                             </div>
                             {currentWeatherData.conditionIcon}
                        </div>
                    </div>
                    <InfoBlock title="Ubicación Actual">
                        <div className="h-48 rounded-md overflow-hidden">
                            <iframe
                                title="Ubicación Actual"
                                width="100%"
                                height="100%"
                                loading="lazy"
                                scrolling="no"
                                src={mapSrc}
                                style={{ border: 0 }}
                            ></iframe>
                        </div>
                    </InfoBlock>
                </div>

                {/* --- MIDDLE COLUMN: Hourly Forecast --- */}
                <div className="lg:col-span-2">
                    <InfoBlock title="Pronóstico por Hora">
                        <ResponsiveContainer width="100%" height={280}>
                            <AreaChart data={hourlyForecastData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <defs>
                                    <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.6}/>
                                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="time" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis yAxisId="left" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis yAxisId="right" orientation="right" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip content={<CustomTooltip />} />
                                <Legend verticalAlign="top" height={36} iconSize={10} wrapperStyle={{fontSize: "12px"}}/>
                                <Area yAxisId="left" type="monotone" dataKey="temp" name="Temperatura (°C)" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#colorTemp)" />
                                <Area yAxisId="right" type="monotone" dataKey="precip" name="Precipitación (%)" stroke="#38bdf8" strokeWidth={2} fill="transparent" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </InfoBlock>
                </div>

                {/* --- BOTTOM ROW: More Details --- */}
                <div className="lg:col-span-1">
                    <InfoBlock title="Pronóstico 7 Días">
                        <div className="space-y-3">
                            {weeklyForecastData.map(item => (
                                <div key={item.day} className="flex items-center justify-between text-sm">
                                    <p className="font-bold w-1/4">{item.day}</p>
                                    <div className="w-1/4 flex justify-center">{item.icon}</div>
                                    <p className="w-1/4 text-right text-[var(--text-muted)]">{item.low}°</p>
                                    <div className="w-full bg-gray-700 rounded-full h-1.5 mx-2">
                                        <div className="bg-gradient-to-r from-cyan-500 to-amber-500 h-1.5 rounded-full" style={{ width: `${(item.high - item.low) / 15 * 100 + 30}%`, marginLeft: `${item.low / 40 * 100}%`}}></div>
                                    </div>
                                    <p className="font-bold w-1/4 text-right">{item.high}°</p>
                                </div>
                            ))}
                        </div>
                    </InfoBlock>
                </div>

                <div className="lg:col-span-1">
                     <InfoBlock title="Viento y UV">
                        <div className="flex flex-col justify-between h-full space-y-4">
                            <div className="flex items-center space-x-4">
                               <div className="w-24 h-24 bg-gray-700/50 rounded-full grid place-items-center relative">
                                    {/* Background icon */}
                                    <WindArrowIcon className="w-16 h-16 text-cyan-400 opacity-20 col-start-1 row-start-1" style={{ transform: `rotate(${currentWeatherData.wind.deg}deg)` }} />
                                    {/* Foreground text */}
                                    <div className="relative text-center col-start-1 row-start-1">
                                        <p className="text-2xl font-bold">{currentWeatherData.wind.speed}</p>
                                        <p className="text-xs">km/h</p>
                                    </div>
                               </div>
                               <div>
                                   <p className="text-lg font-bold">Viento</p>
                                   <p className="text-[var(--text-muted)]">{currentWeatherData.wind.direction}</p>
                               </div>
                            </div>
                            <div>
                                <p className="text-lg font-bold">Índice UV</p>
                                <div className="w-full bg-gray-700 rounded-full h-2.5 my-2">
                                    <div className="bg-gradient-to-r from-green-400 via-yellow-400 to-red-500 h-2.5 rounded-full" style={{ width: `${uvPercentage}%` }}></div>
                                </div>
                                <p className="font-semibold text-center">{currentWeatherData.uvIndex} - Moderado</p>
                            </div>
                        </div>
                    </InfoBlock>
                </div>
                 <div className="lg:col-span-1">
                    <InfoBlock title="Detalles Adicionales">
                        <div className="space-y-4 h-full flex flex-col justify-around">
                            <div className="flex justify-between items-center">
                                <span className="text-[var(--text-muted)] font-semibold">Humedad</span>
                                <span className="text-xl font-bold">{currentWeatherData.humidity}%</span>
                            </div>
                             <div className="flex justify-between items-center">
                                <span className="text-[var(--text-muted)] font-semibold">Presión</span>
                                <span className="text-xl font-bold">{currentWeatherData.pressure} hPa</span>
                            </div>
                             <div className="flex justify-between items-center">
                                <span className="text-[var(--text-muted)] font-semibold">Visibilidad</span>
                                <span className="text-xl font-bold">{currentWeatherData.visibility} km</span>
                            </div>
                             <div className="flex justify-between items-center">
                                <span className="text-[var(--text-muted)] font-semibold">Punto de Rocío</span>
                                <span className="text-xl font-bold">{currentWeatherData.dewPoint}°C</span>
                            </div>
                        </div>
                    </InfoBlock>
                </div>
            </div>
        </div>
    );
};

export default WeatherDashboard;