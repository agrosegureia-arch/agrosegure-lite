/**
 * AgroSegure Lite - Módulo de Autenticación
 */

const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const router = express.Router();

const config = require('../../core/config');
const db = require('../../core/db/postgres');
const { authenticateToken } = require('../../core/utils/auth');

/**
 * POST /auth/register
 * Registro de nuevo usuario
 */
router.post('/register', async (req, res) => {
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
    const existingUser = await db.query(
      'SELECT id FROM users WHERE username = $1 OR email = $2',
      [username, email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(409).json({ error: 'Usuario o email ya registrado' });
    }

    // Hash de la contraseña
    const password_hash = await bcrypt.hash(password, config.BCRYPT_ROUNDS);

    // Crear usuario
    const result = await db.query(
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
 * POST /auth/login
 * Login de usuario y generación de JWT
 */
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username y password son requeridos' });
    }

    // Buscar usuario
    const result = await db.query(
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
      config.JWT_SECRET,
      { expiresIn: config.JWT_EXPIRATION }
    );

    // Calcular fecha de expiración
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 24);

    // Guardar sesión en la base de datos
    await db.query(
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
 * POST /auth/logout
 * Cerrar sesión (invalidar token)
 */
router.post('/logout', authenticateToken, async (req, res) => {
  try {
    // Eliminar sesión de la base de datos
    await db.query('DELETE FROM user_sessions WHERE token = $1', [req.token]);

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
 * GET /auth/me
 * Obtener información del usuario autenticado
 */
router.get('/me', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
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
 * PUT /auth/profile
 * Actualizar perfil del usuario
 */
router.put('/profile', authenticateToken, async (req, res) => {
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

    const result = await db.query(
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
 * PUT /auth/modules
 * Activar/desactivar módulos del usuario
 */
router.put('/modules', authenticateToken, async (req, res) => {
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

    const result = await db.query(
      `UPDATE users SET active_modules = $1, updated_at = NOW()
       WHERE id = $2
       RETURNING id, username, email, full_name, role, active_modules`,
      [JSON.stringify(modules), req.user.id]
    );

    console.log(`✅ Módulos actualizados para: ${req.user.username}`);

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

module.exports = router;
