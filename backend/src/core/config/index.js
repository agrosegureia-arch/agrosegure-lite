/**
 * AgroSegure Lite - Configuración Central
 */

module.exports = {
  // Servidor
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || 'development',

  // JWT
  JWT_SECRET: process.env.JWT_SECRET || 'agrosegure-lite-secret-change-in-production',
  JWT_EXPIRATION: process.env.JWT_EXPIRATION || '24h',
  BCRYPT_ROUNDS: 10,

  // PostgreSQL
  POSTGRES: {
    host: process.env.POSTGRES_HOST || 'localhost',
    port: parseInt(process.env.POSTGRES_PORT || '5432', 10),
    database: process.env.POSTGRES_DB || 'agrosegure',
    user: process.env.POSTGRES_USER || 'agrosegure',
    password: process.env.POSTGRES_PASSWORD || 'agrosegure123',
  },

  // Redis
  REDIS: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379', 10),
  },

  // MQTT
  MQTT: {
    host: process.env.MQTT_HOST || 'localhost',
    port: parseInt(process.env.MQTT_PORT || '1883', 10),
  },

  // AI Service (Python)
  AI_SERVICE: {
    enabled: process.env.AI_SERVICE_ENABLED !== 'false',
    confidenceThreshold: parseFloat(process.env.CONFIDENCE_THRESHOLD || '0.5'),
  },

  // Media
  MEDIA_PATH: process.env.MEDIA_PATH || '/app/media',
  
  // Weather API
  WEATHER_API_KEY: process.env.WEATHER_API_KEY || '',
};
