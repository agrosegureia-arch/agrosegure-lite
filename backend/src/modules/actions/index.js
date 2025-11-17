/**
 * AgroSegure Lite - Módulo de Acciones/Alarmas
 */

const express = require('express');
const router = express.Router();
const db = require('../../core/db/postgres');
const { authenticateToken } = require('../../core/utils/auth');

/**
 * GET /actions
 * Obtener todas las acciones del usuario
 */
router.get('/', authenticateToken, async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const status = req.query.status;

    let query = 'SELECT * FROM actions WHERE user_id = $1';
    const params = [req.user.id];

    if (status) {
      query += ' AND status = $2';
      params.push(status);
      query += ' ORDER BY created_at DESC LIMIT $3';
      params.push(limit);
    } else {
      query += ' ORDER BY created_at DESC LIMIT $2';
      params.push(limit);
    }

    const result = await db.query(query, params);

    res.json({
      success: true,
      actions: result.rows
    });
  } catch (error) {
    console.error('Error obteniendo acciones:', error);
    res.status(500).json({ error: 'Error al obtener acciones' });
  }
});

/**
 * POST /actions
 * Crear una nueva acción/alarma
 */
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { type, trigger_event } = req.body;

    if (!type) {
      return res.status(400).json({ error: 'Campo requerido: type' });
    }

    const result = await db.query(
      `INSERT INTO actions (user_id, type, trigger_event, status)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [req.user.id, type, JSON.stringify(trigger_event || {}), 'pending']
    );

    console.log(`✅ Acción creada: ${type}`);

    res.status(201).json({
      success: true,
      message: 'Acción creada exitosamente',
      action: result.rows[0]
    });
  } catch (error) {
    console.error('Error creando acción:', error);
    res.status(500).json({ error: 'Error al crear acción' });
  }
});

/**
 * GET /actions/:id
 * Obtener información de una acción específica
 */
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM actions WHERE id = $1 AND user_id = $2',
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Acción no encontrada' });
    }

    res.json({
      success: true,
      action: result.rows[0]
    });
  } catch (error) {
    console.error('Error obteniendo acción:', error);
    res.status(500).json({ error: 'Error al obtener acción' });
  }
});

/**
 * PUT /actions/:id
 * Actualizar el estado de una acción
 */
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ error: 'Campo requerido: status' });
    }

    const executed_at = status === 'executed' ? new Date() : null;

    const result = await db.query(
      `UPDATE actions SET status = $1, executed_at = $2
       WHERE id = $3 AND user_id = $4
       RETURNING *`,
      [status, executed_at, req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Acción no encontrada' });
    }

    res.json({
      success: true,
      message: 'Acción actualizada exitosamente',
      action: result.rows[0]
    });
  } catch (error) {
    console.error('Error actualizando acción:', error);
    res.status(500).json({ error: 'Error al actualizar acción' });
  }
});

/**
 * DELETE /actions/:id
 * Eliminar una acción
 */
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      'DELETE FROM actions WHERE id = $1 AND user_id = $2 RETURNING *',
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Acción no encontrada' });
    }

    res.json({
      success: true,
      message: 'Acción eliminada exitosamente'
    });
  } catch (error) {
    console.error('Error eliminando acción:', error);
    res.status(500).json({ error: 'Error al eliminar acción' });
  }
});

module.exports = router;
