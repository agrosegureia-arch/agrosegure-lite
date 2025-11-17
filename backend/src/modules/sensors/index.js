/**
 * AgroSegure Lite - Módulo de Sensores
 */

const express = require('express');
const router = express.Router();
const db = require('../../core/db/postgres');
const { authenticateToken } = require('../../core/utils/auth');

/**
 * GET /sensors
 * Obtener todos los sensores del usuario
 */
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM sensors WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    );

    res.json({
      success: true,
      sensors: result.rows
    });
  } catch (error) {
    console.error('Error obteniendo sensores:', error);
    res.status(500).json({ error: 'Error al obtener sensores' });
  }
});

/**
 * POST /sensors
 * Registrar un nuevo sensor
 */
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { name, type, camera_id, config } = req.body;

    if (!name || !type) {
      return res.status(400).json({ error: 'Campos requeridos: name, type' });
    }

    const result = await db.query(
      `INSERT INTO sensors (user_id, camera_id, name, type, config, status)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [req.user.id, camera_id || null, name, type, JSON.stringify(config || {}), 'inactive']
    );

    console.log(`✅ Sensor registrado: ${name} (${type})`);

    res.status(201).json({
      success: true,
      message: 'Sensor registrado exitosamente',
      sensor: result.rows[0]
    });
  } catch (error) {
    console.error('Error registrando sensor:', error);
    res.status(500).json({ error: 'Error al registrar sensor' });
  }
});

/**
 * GET /sensors/:id
 * Obtener información de un sensor específico
 */
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM sensors WHERE id = $1 AND user_id = $2',
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Sensor no encontrado' });
    }

    res.json({
      success: true,
      sensor: result.rows[0]
    });
  } catch (error) {
    console.error('Error obteniendo sensor:', error);
    res.status(500).json({ error: 'Error al obtener sensor' });
  }
});

/**
 * GET /sensors/:id/events
 * Obtener eventos de un sensor
 */
router.get('/:id/events', authenticateToken, async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 100;

    const result = await db.query(
      `SELECT e.* FROM sensor_events e
       INNER JOIN sensors s ON e.sensor_id = s.id
       WHERE s.id = $1 AND s.user_id = $2
       ORDER BY e.timestamp DESC
       LIMIT $3`,
      [req.params.id, req.user.id, limit]
    );

    res.json({
      success: true,
      events: result.rows
    });
  } catch (error) {
    console.error('Error obteniendo eventos:', error);
    res.status(500).json({ error: 'Error al obtener eventos' });
  }
});

/**
 * PUT /sensors/:id
 * Actualizar un sensor
 */
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { name, type, status, config, camera_id } = req.body;

    const updates = [];
    const values = [];
    let paramCount = 1;

    if (name) {
      updates.push(`name = $${paramCount++}`);
      values.push(name);
    }
    if (type) {
      updates.push(`type = $${paramCount++}`);
      values.push(type);
    }
    if (status) {
      updates.push(`status = $${paramCount++}`);
      values.push(status);
    }
    if (config) {
      updates.push(`config = $${paramCount++}`);
      values.push(JSON.stringify(config));
    }
    if (camera_id !== undefined) {
      updates.push(`camera_id = $${paramCount++}`);
      values.push(camera_id);
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No hay campos para actualizar' });
    }

    values.push(req.params.id, req.user.id);

    const result = await db.query(
      `UPDATE sensors SET ${updates.join(', ')}, updated_at = NOW()
       WHERE id = $${paramCount} AND user_id = $${paramCount + 1}
       RETURNING *`,
      values
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Sensor no encontrado' });
    }

    res.json({
      success: true,
      message: 'Sensor actualizado exitosamente',
      sensor: result.rows[0]
    });
  } catch (error) {
    console.error('Error actualizando sensor:', error);
    res.status(500).json({ error: 'Error al actualizar sensor' });
  }
});

/**
 * DELETE /sensors/:id
 * Eliminar un sensor
 */
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      'DELETE FROM sensors WHERE id = $1 AND user_id = $2 RETURNING *',
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Sensor no encontrado' });
    }

    res.json({
      success: true,
      message: 'Sensor eliminado exitosamente'
    });
  } catch (error) {
    console.error('Error eliminando sensor:', error);
    res.status(500).json({ error: 'Error al eliminar sensor' });
  }
});

module.exports = router;
