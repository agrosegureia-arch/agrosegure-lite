/**
 * AgroSegure Lite - Módulo de Ganado
 */

const express = require('express');
const router = express.Router();
const db = require('../../core/db/postgres');
const { authenticateToken } = require('../../core/utils/auth');

/**
 * GET /livestock
 * Obtener todo el ganado del usuario
 */
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM livestock WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    );

    res.json({
      success: true,
      livestock: result.rows
    });
  } catch (error) {
    console.error('Error obteniendo ganado:', error);
    res.status(500).json({ error: 'Error al obtener ganado' });
  }
});

/**
 * POST /livestock
 * Registrar un nuevo animal
 */
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { tag_id, type, breed, birth_date, weight, health_status, notes } = req.body;

    if (!tag_id || !type) {
      return res.status(400).json({ error: 'Campos requeridos: tag_id, type' });
    }

    const result = await db.query(
      `INSERT INTO livestock (user_id, tag_id, type, breed, birth_date, weight, health_status, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [req.user.id, tag_id, type, breed || null, birth_date || null, weight || null, health_status || 'healthy', notes || null]
    );

    console.log(`✅ Animal registrado: ${tag_id} (${type})`);

    res.status(201).json({
      success: true,
      message: 'Animal registrado exitosamente',
      animal: result.rows[0]
    });
  } catch (error) {
    if (error.code === '23505') { // Unique violation
      return res.status(409).json({ error: 'El tag_id ya está registrado' });
    }
    console.error('Error registrando animal:', error);
    res.status(500).json({ error: 'Error al registrar animal' });
  }
});

/**
 * GET /livestock/:id
 * Obtener información de un animal específico
 */
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM livestock WHERE id = $1 AND user_id = $2',
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Animal no encontrado' });
    }

    res.json({
      success: true,
      animal: result.rows[0]
    });
  } catch (error) {
    console.error('Error obteniendo animal:', error);
    res.status(500).json({ error: 'Error al obtener animal' });
  }
});

/**
 * PUT /livestock/:id
 * Actualizar información de un animal
 */
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { tag_id, type, breed, birth_date, weight, health_status, notes } = req.body;

    const updates = [];
    const values = [];
    let paramCount = 1;

    if (tag_id) {
      updates.push(`tag_id = $${paramCount++}`);
      values.push(tag_id);
    }
    if (type) {
      updates.push(`type = $${paramCount++}`);
      values.push(type);
    }
    if (breed !== undefined) {
      updates.push(`breed = $${paramCount++}`);
      values.push(breed);
    }
    if (birth_date !== undefined) {
      updates.push(`birth_date = $${paramCount++}`);
      values.push(birth_date);
    }
    if (weight !== undefined) {
      updates.push(`weight = $${paramCount++}`);
      values.push(weight);
    }
    if (health_status) {
      updates.push(`health_status = $${paramCount++}`);
      values.push(health_status);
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
      `UPDATE livestock SET ${updates.join(', ')}, updated_at = NOW()
       WHERE id = $${paramCount} AND user_id = $${paramCount + 1}
       RETURNING *`,
      values
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Animal no encontrado' });
    }

    res.json({
      success: true,
      message: 'Animal actualizado exitosamente',
      animal: result.rows[0]
    });
  } catch (error) {
    console.error('Error actualizando animal:', error);
    res.status(500).json({ error: 'Error al actualizar animal' });
  }
});

/**
 * DELETE /livestock/:id
 * Eliminar un animal
 */
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      'DELETE FROM livestock WHERE id = $1 AND user_id = $2 RETURNING *',
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Animal no encontrado' });
    }

    res.json({
      success: true,
      message: 'Animal eliminado exitosamente'
    });
  } catch (error) {
    console.error('Error eliminando animal:', error);
    res.status(500).json({ error: 'Error al eliminar animal' });
  }
});

module.exports = router;
