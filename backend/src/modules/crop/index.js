/**
 * AgroSegure Lite - Módulo de Cultivos
 */

const express = require('express');
const router = express.Router();
const db = require('../../core/db/postgres');
const { authenticateToken } = require('../../core/utils/auth');

/**
 * GET /crop
 * Obtener todos los cultivos del usuario
 */
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM crops WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    );

    res.json({
      success: true,
      crops: result.rows
    });
  } catch (error) {
    console.error('Error obteniendo cultivos:', error);
    res.status(500).json({ error: 'Error al obtener cultivos' });
  }
});

/**
 * POST /crop
 * Registrar un nuevo cultivo
 */
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { name, type, area, planting_date, harvest_date, notes } = req.body;

    if (!name || !type) {
      return res.status(400).json({ error: 'Campos requeridos: name, type' });
    }

    const result = await db.query(
      `INSERT INTO crops (user_id, name, type, area, planting_date, harvest_date, notes, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [req.user.id, name, type, area || null, planting_date || null, harvest_date || null, notes || null, 'active']
    );

    console.log(`✅ Cultivo registrado: ${name} (${type})`);

    res.status(201).json({
      success: true,
      message: 'Cultivo registrado exitosamente',
      crop: result.rows[0]
    });
  } catch (error) {
    console.error('Error registrando cultivo:', error);
    res.status(500).json({ error: 'Error al registrar cultivo' });
  }
});

/**
 * GET /crop/:id
 * Obtener información de un cultivo específico
 */
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM crops WHERE id = $1 AND user_id = $2',
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Cultivo no encontrado' });
    }

    res.json({
      success: true,
      crop: result.rows[0]
    });
  } catch (error) {
    console.error('Error obteniendo cultivo:', error);
    res.status(500).json({ error: 'Error al obtener cultivo' });
  }
});

/**
 * PUT /crop/:id
 * Actualizar un cultivo
 */
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { name, type, area, planting_date, harvest_date, status, notes } = req.body;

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
    if (area !== undefined) {
      updates.push(`area = $${paramCount++}`);
      values.push(area);
    }
    if (planting_date !== undefined) {
      updates.push(`planting_date = $${paramCount++}`);
      values.push(planting_date);
    }
    if (harvest_date !== undefined) {
      updates.push(`harvest_date = $${paramCount++}`);
      values.push(harvest_date);
    }
    if (status) {
      updates.push(`status = $${paramCount++}`);
      values.push(status);
    }
    if (notes !== undefined) {
      updates.push(`notes = $${paramCount++}`);
      values.push(notes);
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No hay campos para actualizar' });
    }

    values.push(req.params.id, req.user.id);

    const result = await db.query(
      `UPDATE crops SET ${updates.join(', ')}, updated_at = NOW()
       WHERE id = $${paramCount} AND user_id = $${paramCount + 1}
       RETURNING *`,
      values
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Cultivo no encontrado' });
    }

    res.json({
      success: true,
      message: 'Cultivo actualizado exitosamente',
      crop: result.rows[0]
    });
  } catch (error) {
    console.error('Error actualizando cultivo:', error);
    res.status(500).json({ error: 'Error al actualizar cultivo' });
  }
});

/**
 * DELETE /crop/:id
 * Eliminar un cultivo
 */
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      'DELETE FROM crops WHERE id = $1 AND user_id = $2 RETURNING *',
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Cultivo no encontrado' });
    }

    res.json({
      success: true,
      message: 'Cultivo eliminado exitosamente'
    });
  } catch (error) {
    console.error('Error eliminando cultivo:', error);
    res.status(500).json({ error: 'Error al eliminar cultivo' });
  }
});

module.exports = router;
