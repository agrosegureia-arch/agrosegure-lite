import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import SetupWizard from './SetupWizard'; // <- NUEVA IMPORTACIÓN

interface DashboardProps {
  systemConfig: any;
}

interface SystemStats {
  sensors: { total: number; online: number };
  cameras: { total: number; online: number };
  events: { today: number; total: number };
  detections: { today: number; total: number };
}

const Dashboard: React.FC<DashboardProps> = ({ systemConfig }) => {
  const [stats, setStats] = useState<SystemStats>({
    sensors: { total: 0, online: 0 },
    cameras: { total: 0, online: 0 },
    events: { today: 0, total: 0 },
    detections: { today: 0, total: 0 },
  });

  const [recentEvents, setRecentEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
    const interval = setInterval(loadDashboardData, 10000); // Update every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const loadDashboardData = async () => {
    try {
      const [sensors, cameras, health] = await Promise.all([
        api.sensor.getSensors(),
        api.camera.getCameras(),
        api.health.checkAllServices(),
      ]);

      const onlineSensors = sensors.filter(s => s.status === 'online').length;
      const onlineCameras = cameras.filter(c => c.status === 'online').length;

      setStats({
        sensors: { total: sensors.length, online: onlineSensors },
        cameras: { total: cameras.length, online: onlineCameras },
        events: { today: 12, total: 45 }, // Mock data - would come from events API
        detections: { today: 8, total: 23 }, // Mock data
      });

      // Mock recent events - in real app, would come from events API
      setRecentEvents([
        { id: 1, type: 'ai_detection', message: 'Persona detectada en Campo Norte', timestamp: new Date().toISOString(), severity: 'high' },
        { id: 2, type: 'sensor_alert', message: 'Movimiento detectado en Establo Principal', timestamp: new Date(Date.now() - 300000).toISOString(), severity: 'medium' },
        { id: 3, type: 'ai_detection', message: 'Vehículo detectado en Entrada Principal', timestamp: new Date(Date.now() - 600000).toISOString(), severity: 'high' },
      ]);

    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, subtitle, icon, color }: any) => (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <div className="flex items-center">
        <div className={`p-3 rounded-full ${color} bg-opacity-10`}>
          <span className="text-2xl">{icon}</span>
        </div>
        <div className="ml-4">
          <h3 className="text-sm font-medium text-gray-500">{title}</h3>
          <p className="text-2xl font-semibold text-gray-900">{value}</p>
          <p className="text-sm text-gray-500">{subtitle}</p>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Sistema de seguridad agrícola - Monitoreo en tiempo real
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Sensores Activos"
          value={`${stats.sensors.online}/${stats.sensors.total}`}
          subtitle="Conectados"
          icon="📡"
          color="text-blue-600"
        />
        <StatCard
          title="Cámaras Activas"
          value={`${stats.cameras.online}/${stats.cameras.total}`}
          subtitle="Transmitiendo"
          icon="📷"
          color="text-green-600"
        />
        <StatCard
          title="Eventos Hoy"
          value={stats.events.today}
          subtitle="Alertas del día"
          icon="🚨"
          color="text-red-600"
        />
        <StatCard
          title="Detecciones IA"
          value={stats.detections.today}
          subtitle="Objetos identificados"
          icon="🤖"
          color="text-purple-600"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Acciones Rápidas</h3>
            <div className="grid grid-cols-2 gap-4">
              <Link
                to="/monitoring"
                className="bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-lg text-center transition-colors"
              >
                <div className="text-2xl mb-2">👁️</div>
                <div className="font-medium">Monitoreo en Vivo</div>
              </Link>
              <Link
                to="/devices"
                className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-lg text-center transition-colors"
              >
                <div className="text-2xl mb-2">🔧</div>
                <div className="font-medium">Gestionar Dispositivos</div>
              </Link>
              <button
                onClick={() => api.sensor.startSimulation()}
                className="bg-purple-500 hover:bg-purple-600 text-white p-4 rounded-lg text-center transition-colors"
              >
                <div className="text-2xl mb-2">🎮</div>
                <div className="font-medium">Iniciar Simulación</div>
              </button>
              <button
                onClick={() => api.notification.testNotification()}
                className="bg-orange-500 hover:bg-orange-600 text-white p-4 rounded-lg text-center transition-colors"
              >
                <div className="text-2xl mb-2">📱</div>
                <div className="font-medium">Probar Notificación</div>
              </button>
            </div>
          </div>
        </div>

        {/* Recent Events */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Eventos Recientes</h3>
          <div className="space-y-3">
            {recentEvents.map((event) => (
              <div key={event.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className={`w-2 h-2 mt-2 rounded-full ${
                  event.severity === 'high' ? 'bg-red-500' : 'bg-yellow-500'
                }`}></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{event.message}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(event.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* System Info */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Información del Sistema</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-medium text-gray-700">Configuración</h4>
            <p className="text-sm text-gray-600">
              Cámaras: {systemConfig?.camera_count} ({systemConfig?.camera_protocol})
            </p>
            <p className="text-sm text-gray-600">
              Sensores: {systemConfig?.sensor_count} ({systemConfig?.sensor_protocol})
            </p>
          </div>
          <div>
            <h4 className="font-medium text-gray-700">Contacto</h4>
            <p className="text-sm text-gray-600">Email: {systemConfig?.email}</p>
            <p className="text-sm text-gray-600">Teléfono: {systemConfig?.phone}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
