// frontend/src/services/api.ts
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor para agregar token JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor para manejar errores
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ==================== AUTH ====================

export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  
  register: (email: string, password: string, name: string) =>
    api.post('/auth/register', { email, password, name }),
  
  getProfile: () =>
    api.get('/auth/me'),
  
  updateModules: (modules: string[]) =>
    api.put('/auth/modules', { modules })
};

// ==================== WATCH ====================

export const watchAPI = {
  // Escaneo de red
  scanNetwork: (ipRange?: string) =>
    api.post('/watch/scan-network', { ipRange }),
  
  // Escaneo WiFi
  scanWiFi: () =>
    api.post('/watch/scan-wifi'),
  
  // Obtener último escaneo
  getLastScan: () =>
    api.get('/watch/last-scan'),
  
  // Activar Watch Intelligent
  activate: () =>
    api.post('/watch/activate'),
  
  // Desactivar Watch Intelligent
  deactivate: () =>
    api.post('/watch/deactivate'),
  
  // Obtener estado
  getStatus: () =>
    api.get('/watch/status'),
  
  // Clasificación IA
  classifyImage: (imageData: string) =>
    api.post('/watch/ai/classify', { imageData }),
  
  // Enviar alerta
  sendAlert: (alertData: any) =>
    api.post('/watch/alert', alertData),
  
  // Guardar configuración de dispositivos
  saveDeviceConfig: (config: any) =>
    api.post('/watch/devices/save-config', config)
};

// ==================== DEVICES ====================

export const devicesAPI = {
  // Listar dispositivos
  list: () =>
    api.get('/devices'),
  
  // Registrar dispositivo
  register: (device: any) =>
    api.post('/devices/register', device),
  
  // Registro masivo
  bulkRegister: (devices: any[]) =>
    api.post('/devices/bulk-register', { devices }),
  
  // Eliminar dispositivo
  delete: (deviceId: string) =>
    api.delete(`/devices/${deviceId}`),
  
  // Actualizar dispositivo
  update: (deviceId: string, data: any) =>
    api.put(`/devices/${deviceId}`, data)
};

// ==================== CAMERAS ====================

export const camerasAPI = {
  // Capturar video
  captureVideo: (cameraId: string, duration?: number) =>
    api.post(`/cameras/${cameraId}/capture-video`, { duration }),
  
  // Obtener stream
  getStream: (cameraId: string) =>
    api.get(`/cameras/${cameraId}/stream`),
  
  // Listar cámaras
  list: () =>
    api.get('/cameras')
};

// ==================== SENSORS ====================

export const sensorsAPI = {
  // Listar sensores
  list: () =>
    api.get('/sensors'),
  
  // Obtener eventos
  getEvents: (sensorId?: string) =>
    api.get('/sensors/events', { params: { sensorId } }),
  
  // Test de sensor
  test: (sensorId: string) =>
    api.post(`/sensors/${sensorId}/test`)
};

// ==================== ACTIONS ====================

export const actionsAPI = {
  // Ejecutar acción
  execute: (actionType: string, params: any) =>
    api.post('/actions/execute', { actionType, params }),
  
  // Listar acciones disponibles
  list: () =>
    api.get('/actions')
};

// ==================== CROP ====================

export const cropAPI = {
  // Obtener datos agrícolas
  getData: (startDate?: string, endDate?: string) =>
    api.get('/crop/data', { params: { startDate, endDate } }),
  
  // Obtener clima actual
  getCurrentWeather: () =>
    api.get('/crop/weather'),
  
  // Obtener pronóstico
  getForecast: () =>
    api.get('/crop/forecast')
};

// ==================== LIVESTOCK ====================

export const livestockAPI = {
  // Obtener tracking GPS
  getTracking: (animalId?: string) =>
    api.get('/livestock/tracking', { params: { animalId } }),
  
  // Posiciones actuales
  getCurrentPositions: () =>
    api.get('/livestock/current-positions'),
  
  // Crear cerca virtual
  createFence: (fenceData: any) =>
    api.post('/livestock/fences', fenceData),
  
  // Listar cercas
  listFences: () =>
    api.get('/livestock/fences')
};

// ==================== NOTIFICATIONS ====================

export const notificationsAPI = {
  // Listar notificaciones
  list: (limit?: number) =>
    api.get('/notifications', { params: { limit } }),
  
  // Marcar como leída
  markAsRead: (notificationId: string) =>
    api.put(`/notifications/${notificationId}/read`)
};

export default api;
