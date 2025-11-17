/**
 * AgroSegure Lite - Backend Unificado
 * Servidor principal que consolida todos los módulos
 */

const express = require('express');
const cors = require('cors');
const config = require('./src/core/config');
const db = require('./src/core/db/postgres');
const { connectRedis } = require('./src/core/db/redis');

const app = express();

// ============================================
// MIDDLEWARE
// ============================================

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos de media
app.use('/media', express.static(config.MEDIA_PATH));

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// ============================================
// RUTAS DE MÓDULOS
// ============================================

// Módulo de autenticación
app.use('/auth', require('./src/modules/auth'));

// Módulo de cámaras
app.use('/camera', require('./src/modules/camera'));

// Módulo de sensores
app.use('/sensors', require('./src/modules/sensors'));

// Módulo de IA
app.use('/ai', require('./src/modules/ai'));

// Módulo de cultivos
app.use('/crop', require('./src/modules/crop'));

// Módulo de ganado
app.use('/livestock', require('./src/modules/livestock'));

// Módulo de notificaciones
app.use('/notifications', require('./src/modules/notifications'));

// Módulo de clima
app.use('/weather', require('./src/modules/weather'));

// Módulo de acciones/alarmas
app.use('/actions', require('./src/modules/actions'));

// ============================================
// RUTAS GENERALES
// ============================================

/**
 * GET /health
 * Health check endpoint
 */
app.get('/health', async (req, res) => {
  try {
    // Verificar conexión a PostgreSQL
    await db.query('SELECT NOW()');
    
    res.json({
      status: 'healthy',
      service: 'agrosegure-lite-backend',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      database: 'connected',
      redis: 'connected'
    });
  } catch (error) {
    res.status(500).json({
      status: 'unhealthy',
      error: error.message
    });
  }
});

/**
 * GET /
 * Root endpoint
 */
app.get('/', (req, res) => {
  res.json({
    name: 'AgroSegure Lite Backend',
    version: '1.0.0',
    description: 'Backend unificado para Raspberry Pi',
    endpoints: {
      auth: '/auth',
      camera: '/camera',
      sensors: '/sensors',
      ai: '/ai',
      crop: '/crop',
      livestock: '/livestock',
      notifications: '/notifications',
      weather: '/weather',
      actions: '/actions',
      health: '/health'
    }
  });
});

// ============================================
// MANEJO DE ERRORES
// ============================================

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Endpoint no encontrado',
    path: req.path
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'Error interno del servidor',
    message: config.NODE_ENV === 'development' ? err.message : undefined
  });
});

// ============================================
// INICIALIZACIÓN
// ============================================

async function startServer() {
  try {
    console.log('🚀 Iniciando AgroSegure Lite Backend...');
    
    // Conectar a Redis
    await connectRedis();
    
    // Inicializar base de datos
    await db.initDatabase();
    
    // Iniciar servidor
    app.listen(config.PORT, () => {
      console.log(`✅ Servidor escuchando en puerto ${config.PORT}`);
      console.log(`📍 Entorno: ${config.NODE_ENV}`);
      console.log(`🌐 URL: http://localhost:${config.PORT}`);
      console.log('');
      console.log('Endpoints disponibles:');
      console.log('  - POST   /auth/register');
      console.log('  - POST   /auth/login');
      console.log('  - GET    /auth/me');
      console.log('  - GET    /camera');
      console.log('  - GET    /sensors');
      console.log('  - GET    /ai/detections');
      console.log('  - GET    /crop');
      console.log('  - GET    /livestock');
      console.log('  - GET    /notifications');
      console.log('  - GET    /weather');
      console.log('  - GET    /actions');
      console.log('  - GET    /health');
    });
    
  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error);
    process.exit(1);
  }
}

// Manejo de señales de terminación
process.on('SIGTERM', () => {
  console.log('SIGTERM recibido, cerrando servidor...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT recibido, cerrando servidor...');
  process.exit(0);
});

// Iniciar servidor
startServer();
