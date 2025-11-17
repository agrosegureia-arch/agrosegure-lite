/**
 * AgroSegure - Auth Service
 * Sistema de autenticación con JWT, registro, login y gestión de módulos
 */

const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Pool } = require('pg');
const { createClient } = require('redis');

const app = express();
const PORT = process.env.PORT || 3011;

// Configuración
const JWT_SECRET = process.env.JWT_SECRET || 'agrosegure-secret-key-change-in-production';
const JWT_EXPIRATION = process.env.JWT_EXPIRATION || '24h';
const BCRYPT_ROUNDS = 10;

const POSTGRES_HOST = process.env.POSTGRES_HOST || 'postgres';
const POSTGRES_PORT = parseInt(process.env.POSTGRES_PORT || '5432', 10);
const POSTGRES_DB = process.env.POSTGRES_DB || 'agrosegure';
const POSTGRES_USER = process.env.POSTGRES_USER || 'agrosegure';
const POSTGRES_PASSWORD = process.env.POSTGRES_PASSWORD || 'agrosegure123';

const REDIS_HOST = process.env.REDIS_HOST || 'redis';
const REDIS_PORT = parseInt(process.env.REDIS_PORT || '6379', 10);

// Cliente PostgreSQL
const pgPool = new Pool({
  host: POSTGRES_HOST,
  port: POSTGRES_PORT,
  database: POSTGRES_DB,
  user: POSTGRES_USER,
  password: POSTGRES_PASSWORD,
});

// Cliente Redis
const redisClient = createClient({
  url: `redis://${REDIS_HOST}:${REDIS_PORT}`
});

redisClient.on('error', (err) => console.error('❌ Redis Client Error:', err));

// Middleware
app.use(express.json());

// ============================================
// MIDDLEWARE DE AUTENTICACIÓN
// ============================================

/**
 * Middleware para verificar JWT en las peticiones
 */
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ error: 'Token no proporcionado' });
  }

  jwt.verify(token, JWT_SECRET, async (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Token inválido o expirado' });
    }

    // Verificar que el token esté en la base de datos
    try {
      const result = await pgPool.query(
        'SELECT * FROM user_sessions WHERE token = $1 AND expires_at > NOW()',
        [token]
      );

      if (result.rows.length === 0) {
        return res.status(403).json({ error: 'Sesión expirada' });
      }

      req.user = user;
      next();
    } catch (error) {
      console.error('Error verificando sesión:', error);
      return res.status(500).json({ error: 'Error verificando sesión' });
    }
  });
}

// ============================================
// ENDPOINTS DE AUTENTICACIÓN
// ============================================

/**
 * POST /api/auth/register
 * Registro de nuevo usuario
 */
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password, full_name } = req.body;

    // Validaciones
    if (!username || !email || !password) {
      return res.status(400).json({ error: 'Campos requeridos: username, email, password' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'La contraseña debe tener al menos 6 caracteres' });
    }

    // Verificar si el usuario ya existe
    const existingUser = await pgPool.query(
      'SELECT id FROM users WHERE username = $1 OR email = $2',
      [username, email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(409).json({ error: 'Usuario o email ya registrado' });
    }

    // Hash de la contraseña
    const password_hash = await bcrypt.hash(password, BCRYPT_ROUNDS);

    // Crear usuario
    const result = await pgPool.query(
      `INSERT INTO users (username, email, password_hash, full_name, role, active_modules)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, username, email, full_name, role, active_modules, created_at`,
      [username, email, password_hash, full_name || username, 'user', JSON.stringify([])]
    );

    const newUser = result.rows[0];

    console.log(`✅ Usuario registrado: ${username} (${email})`);

    res.status(201).json({
      success: true,
      message: 'Usuario registrado exitosamente',
      user: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        full_name: newUser.full_name,
        role: newUser.role,
        active_modules: newUser.active_modules
      }
    });

  } catch (error) {
    console.error('Error en registro:', error);
    res.status(500).json({ error: 'Error al registrar usuario' });
  }
});

/**
 * POST /api/auth/login
 * Login de usuario y generación de JWT
 */
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username y password son requeridos' });
    }

    // Buscar usuario
    const result = await pgPool.query(
      'SELECT * FROM users WHERE username = $1 OR email = $1',
      [username]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const user = result.rows[0];

    // Verificar contraseña
    const validPassword = await bcrypt.compare(password, user.password_hash);

    if (!validPassword) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // Generar JWT
    const token = jwt.sign(
      {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role
      },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRATION }
    );

    // Calcular fecha de expiración
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 24);

    // Guardar sesión en la base de datos
    await pgPool.query(
      'INSERT INTO user_sessions (user_id, token, expires_at) VALUES ($1, $2, $3)',
      [user.id, token, expiresAt]
    );

    console.log(`✅ Login exitoso: ${user.username}`);

    res.json({
      success: true,
      message: 'Login exitoso',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        full_name: user.full_name,
        role: user.role,
        active_modules: user.active_modules
      }
    });

  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ error: 'Error al iniciar sesión' });
  }
});

/**
 * POST /api/auth/logout
 * Cerrar sesión (invalidar token)
 */
app.post('/api/auth/logout', authenticateToken, async (req, res) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader.split(' ')[1];

    // Eliminar sesión de la base de datos
    await pgPool.query('DELETE FROM user_sessions WHERE token = $1', [token]);

    console.log(`✅ Logout exitoso: ${req.user.username}`);

    res.json({
      success: true,
      message: 'Sesión cerrada exitosamente'
    });

  } catch (error) {
    console.error('Error en logout:', error);
    res.status(500).json({ error: 'Error al cerrar sesión' });
  }
});

/**
 * GET /api/auth/me
 * Obtener información del usuario autenticado
 */
app.get('/api/auth/me', authenticateToken, async (req, res) => {
  try {
    const result = await pgPool.query(
      'SELECT id, username, email, full_name, role, active_modules, created_at FROM users WHERE id = $1',
      [req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json({
      success: true,
      user: result.rows[0]
    });

  } catch (error) {
    console.error('Error obteniendo perfil:', error);
    res.status(500).json({ error: 'Error al obtener perfil' });
  }
});

/**
 * PUT /api/auth/profile
 * Actualizar perfil del usuario
 */
app.put('/api/auth/profile', authenticateToken, async (req, res) => {
  try {
    const { full_name, email } = req.body;

    const updates = [];
    const values = [];
    let paramCount = 1;

    if (full_name) {
      updates.push(`full_name = $${paramCount++}`);
      values.push(full_name);
    }

    if (email) {
      updates.push(`email = $${paramCount++}`);
      values.push(email);
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No hay campos para actualizar' });
    }

    values.push(req.user.id);

    const result = await pgPool.query(
      `UPDATE users SET ${updates.join(', ')}, updated_at = NOW()
       WHERE id = $${paramCount}
       RETURNING id, username, email, full_name, role, active_modules`,
      values
    );

    console.log(`✅ Perfil actualizado: ${req.user.username}`);

    res.json({
      success: true,
      message: 'Perfil actualizado exitosamente',
      user: result.rows[0]
    });

  } catch (error) {
    console.error('Error actualizando perfil:', error);
    res.status(500).json({ error: 'Error al actualizar perfil' });
  }
});

/**
 * PUT /api/auth/modules
 * Activar/desactivar módulos del usuario
 */
app.put('/api/auth/modules', authenticateToken, async (req, res) => {
  try {
    const { modules } = req.body;

    if (!Array.isArray(modules)) {
      return res.status(400).json({ error: 'modules debe ser un array' });
    }

    const validModules = ['watch', 'crop', 'livestock'];
    const invalidModules = modules.filter(m => !validModules.includes(m));

    if (invalidModules.length > 0) {
      return res.status(400).json({
        error: `Módulos inválidos: ${invalidModules.join(', ')}`,
        validModules
      });
    }

    const result = await pgPool.query(
      `UPDATE users SET active_modules = $1, updated_at = NOW()
       WHERE id = $2
       RETURNING id, username, email, full_name, role, active_modules`,
      [JSON.stringify(modules), req.user.id]
    );

    console.log(`✅ Módulos actualizados para ${req.user.username}: ${modules.join(', ')}`);

    res.json({
      success: true,
      message: 'Módulos actualizados exitosamente',
      user: result.rows[0]
    });

  } catch (error) {
    console.error('Error actualizando módulos:', error);
    res.status(500).json({ error: 'Error al actualizar módulos' });
  }
});

/**
 * PUT /api/auth/password
 * Cambiar contraseña
 */
app.put('/api/auth/password', authenticateToken, async (req, res) => {
  try {
    const { current_password, new_password } = req.body;

    if (!current_password || !new_password) {
      return res.status(400).json({ error: 'current_password y new_password son requeridos' });
    }

    if (new_password.length < 6) {
      return res.status(400).json({ error: 'La nueva contraseña debe tener al menos 6 caracteres' });
    }

    // Obtener usuario
    const result = await pgPool.query('SELECT password_hash FROM users WHERE id = $1', [req.user.id]);
    const user = result.rows[0];

    // Verificar contraseña actual
    const validPassword = await bcrypt.compare(current_password, user.password_hash);

    if (!validPassword) {
      return res.status(401).json({ error: 'Contraseña actual incorrecta' });
    }

    // Hash de la nueva contraseña
    const new_password_hash = await bcrypt.hash(new_password, BCRYPT_ROUNDS);

    // Actualizar contraseña
    await pgPool.query(
      'UPDATE users SET password_hash = $1, updated_at = NOW() WHERE id = $2',
      [new_password_hash, req.user.id]
    );

    // Invalidar todas las sesiones anteriores
    await pgPool.query('DELETE FROM user_sessions WHERE user_id = $1', [req.user.id]);

    console.log(`✅ Contraseña cambiada: ${req.user.username}`);

    res.json({
      success: true,
      message: 'Contraseña actualizada exitosamente. Por favor, inicia sesión nuevamente.'
    });

  } catch (error) {
    console.error('Error cambiando contraseña:', error);
    res.status(500).json({ error: 'Error al cambiar contraseña' });
  }
});

// ============================================
// ENDPOINTS DE ADMINISTRACIÓN
// ============================================

/**
 * GET /api/auth/users (solo admin)
 * Listar todos los usuarios
 */
app.get('/api/auth/users', authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Acceso denegado. Solo administradores.' });
    }

    const result = await pgPool.query(
      'SELECT id, username, email, full_name, role, active_modules, created_at FROM users ORDER BY created_at DESC'
    );

    res.json({
      success: true,
      users: result.rows
    });

  } catch (error) {
    console.error('Error listando usuarios:', error);
    res.status(500).json({ error: 'Error al listar usuarios' });
  }
});

// ============================================
// HEALTH CHECK
// ============================================

app.get('/health', async (req, res) => {
  try {
    await pgPool.query('SELECT 1');
    
    res.json({
      status: 'healthy',
      service: 'auth-service',
      postgres: 'connected',
      redis: redisClient.isOpen ? 'connected' : 'disconnected',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(503).json({
      status: 'unhealthy',
      error: error.message
    });
  }
});

// ============================================
// INICIALIZACIÓN
// ============================================

async function initializeService() {
  try {
    await redisClient.connect();
    console.log('✅ Connected to Redis');

    await pgPool.query('SELECT 1');
    console.log('✅ Connected to PostgreSQL');

    console.log('✅ Auth Service initialized successfully');

  } catch (error) {
    console.error('❌ Failed to initialize Auth Service:', error);
    process.exit(1);
  }
}

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('🛑 Shutting down Auth Service...');
  if (redisClient.isOpen) await redisClient.quit();
  await pgPool.end();
  process.exit(0);
});

// Iniciar servicio
initializeService();

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════╗
║   AgroSegure - Auth Service                           ║
║   🔐 Autenticación JWT + Gestión de Usuarios          ║
╠════════════════════════════════════════════════════════╣
║   Puerto API:      ${PORT}                                ║
║   JWT Expiration:  ${JWT_EXPIRATION}                                  ║
╚════════════════════════════════════════════════════════╝
  `);
});

module.exports = { authenticateToken };
