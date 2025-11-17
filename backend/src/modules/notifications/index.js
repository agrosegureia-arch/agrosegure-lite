/**
 * AgroSegure Lite - Módulo de Notificaciones
 */

const express = require('express');
const router = express.Router();
const db = require('../../core/db/postgres');
const { authenticateToken } = require('../../core/utils/auth');

/**
 * GET /notifications
 * Obtener todas las notificaciones del usuario
 */
router.get('/', authenticateToken, async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const unreadOnly = req.query.unread === 'true';

    let query = 'SELECT * FROM notifications WHERE user_id = $1';
    const params = [req.user.id];

    if (unreadOnly) {
      query += ' AND read = false';
    }

    query += ' ORDER BY created_at DESC LIMIT $2';
    params.push(limit);

    const result = await db.query(query, params);

    res.json({
      success: true,
      notifications: result.rows
    });
  } catch (error) {
    console.error('Error obteniendo notificaciones:', error);
    res.status(500).json({ error: 'Error al obtener notificaciones' });
  }
});

/**
 * POST /notifications
 * Crear una nueva notificación
 */
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { type, title, message } = req.body;

    if (!type || !title || !message) {
      return res.status(400).json({ error: 'Campos requeridos: type, title, message' });
    }

    const result = await db.query(
      `INSERT INTO notifications (user_id, type, title, message)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [req.user.id, type, title, message]
    );

    res.status(201).json({
      success: true,
      message: 'Notificación creada exitosamente',
      notification: result.rows[0]
    });
  } catch (error) {
    console.error('Error creando notificación:', error);
    res.status(500).json({ error: 'Error al crear notificación' });
  }
});

/**
 * PUT /notifications/:id/read
 * Marcar una notificación como leída
 */
router.put('/:id/read', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      `UPDATE notifications SET read = true
       WHERE id = $1 AND user_id = $2
       RETURNING *`,
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Notificación no encontrada' });
    }

    res.json({
      success: true,
      message: 'Notificación marcada como leída',
      notification: result.rows[0]
    });
  } catch (error) {
    console.error('Error marcando notificación:', error);
    res.status(500).json({ error: 'Error al marcar notificación' });
  }
});

/**
 * PUT /notifications/read-all
 * Marcar todas las notificaciones como leídas
 */
router.put('/read-all', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      'UPDATE notifications SET read = true WHERE user_id = $1 AND read = false',
      [req.user.id]
    );

    res.json({
      success: true,
      message: `${result.rowCount} notificaciones marcadas como leídas`
    });
  } catch (error) {
    console.error('Error marcando notificaciones:', error);
    res.status(500).json({ error: 'Error al marcar notificaciones' });
  }
});

/**
 * DELETE /notifications/:id
 * Eliminar una notificación
 */
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      'DELETE FROM notifications WHERE id = $1 AND user_id = $2 RETURNING *',
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Notificación no encontrada' });
    }

    res.json({
      success: true,
      message: 'Notificación eliminada exitosamente'
    });
  } catch (error) {
    console.error('Error eliminando notificación:', error);
    res.status(500).json({ error: 'Error al eliminar notificación' });
  }
});

module.exports = router;
