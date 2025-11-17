/**
 * AgroSegure Lite - Cliente PostgreSQL
 */

const { Pool } = require('pg');
const config = require('../config');

const pool = new Pool(config.POSTGRES);

pool.on('connect', () => {
  console.log('✅ Conectado a PostgreSQL');
});

pool.on('error', (err) => {
  console.error('❌ Error en PostgreSQL:', err);
});

/**
 * Inicializar las tablas de la base de datos
 */
async function initDatabase() {
  const client = await pool.connect();
  
  try {
    console.log('🔧 Inicializando base de datos...');

    // Tabla de usuarios
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        full_name VARCHAR(100),
        role VARCHAR(20) DEFAULT 'user',
        active_modules JSONB DEFAULT '[]',
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      )
    `);

    // Tabla de sesiones
    await client.query(`
      CREATE TABLE IF NOT EXISTS user_sessions (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        token TEXT NOT NULL,
        expires_at TIMESTAMP NOT NULL,
        created_at TIMESTAMP DEFAULT NOW()
      )
    `);

    // Tabla de cámaras
    await client.query(`
      CREATE TABLE IF NOT EXISTS cameras (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        name VARCHAR(100) NOT NULL,
        type VARCHAR(20) NOT NULL,
        url TEXT,
        status VARCHAR(20) DEFAULT 'offline',
        location JSONB,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      )
    `);

    // Tabla de sensores
    await client.query(`
      CREATE TABLE IF NOT EXISTS sensors (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        camera_id INTEGER REFERENCES cameras(id) ON DELETE SET NULL,
        name VARCHAR(100) NOT NULL,
        type VARCHAR(50) NOT NULL,
        status VARCHAR(20) DEFAULT 'inactive',
        config JSONB DEFAULT '{}',
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      )
    `);

    // Tabla de eventos de sensores
    await client.query(`
      CREATE TABLE IF NOT EXISTS sensor_events (
        id SERIAL PRIMARY KEY,
        sensor_id INTEGER REFERENCES sensors(id) ON DELETE CASCADE,
        event_type VARCHAR(50) NOT NULL,
        value JSONB,
        timestamp TIMESTAMP DEFAULT NOW()
      )
    `);

    // Tabla de detecciones de IA
    await client.query(`
      CREATE TABLE IF NOT EXISTS ai_detections (
        id SERIAL PRIMARY KEY,
        camera_id INTEGER REFERENCES cameras(id) ON DELETE CASCADE,
        sensor_id INTEGER REFERENCES sensors(id) ON DELETE SET NULL,
        hostile_presence BOOLEAN DEFAULT FALSE,
        threat_level VARCHAR(20),
        detections JSONB DEFAULT '[]',
        evidence_path TEXT,
        annotated_path TEXT,
        timestamp TIMESTAMP DEFAULT NOW()
      )
    `);

    // Tabla de cultivos
    await client.query(`
      CREATE TABLE IF NOT EXISTS crops (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        name VARCHAR(100) NOT NULL,
        type VARCHAR(50) NOT NULL,
        area FLOAT,
        planting_date DATE,
        harvest_date DATE,
        status VARCHAR(20) DEFAULT 'active',
        notes TEXT,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      )
    `);

    // Tabla de ganado
    await client.query(`
      CREATE TABLE IF NOT EXISTS livestock (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        tag_id VARCHAR(50) UNIQUE NOT NULL,
        type VARCHAR(50) NOT NULL,
        breed VARCHAR(100),
        birth_date DATE,
        weight FLOAT,
        health_status VARCHAR(50) DEFAULT 'healthy',
        notes TEXT,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      )
    `);

    // Tabla de acciones/alarmas
    await client.query(`
      CREATE TABLE IF NOT EXISTS actions (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        type VARCHAR(50) NOT NULL,
        status VARCHAR(20) DEFAULT 'pending',
        trigger_event JSONB,
        executed_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT NOW()
      )
    `);

    // Tabla de notificaciones
    await client.query(`
      CREATE TABLE IF NOT EXISTS notifications (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        type VARCHAR(50) NOT NULL,
        title VARCHAR(200) NOT NULL,
        message TEXT NOT NULL,
        read BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT NOW()
      )
    `);

    console.log('✅ Base de datos inicializada correctamente');
  } catch (error) {
    console.error('❌ Error inicializando base de datos:', error);
    throw error;
  } finally {
    client.release();
  }
}

module.exports = {
  pool,
  query: (text, params) => pool.query(text, params),
  initDatabase,
};
