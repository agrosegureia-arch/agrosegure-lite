/**
 * AgroSegure Lite - Middleware de Autenticación
 */

const jwt = require('jsonwebtoken');
const config = require('../config');
const db = require('../db/postgres');

/**
 * Middleware para verificar JWT en las peticiones
 */
async function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ error: 'Token no proporcionado' });
  }

  jwt.verify(token, config.JWT_SECRET, async (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Token inválido o expirado' });
    }

    // Verificar que el token esté en la base de datos
    try {
      const result = await db.query(
        'SELECT * FROM user_sessions WHERE token = $1 AND expires_at > NOW()',
        [token]
      );

      if (result.rows.length === 0) {
        return res.status(403).json({ error: 'Sesión expirada' });
      }

      req.user = user;
      req.token = token;
      next();
    } catch (error) {
      console.error('Error verificando sesión:', error);
      return res.status(500).json({ error: 'Error verificando sesión' });
    }
  });
}

module.exports = {
  authenticateToken,
};
