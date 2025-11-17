/**
 * AgroSegure Lite - Módulo de Cámaras
 */

const express = require('express');
const router = express.Router();
const db = require('../../core/db/postgres');
const { authenticateToken } = require('../../core/utils/auth');

/**
 * GET /camera
 * Obtener todas las cámaras del usuario
 */
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM cameras WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    );

    res.json({
      success: true,
      cameras: result.rows
    });
  } catch (error) {
    console.error('Error obteniendo cámaras:', error);
    res.status(500).json({ error: 'Error al obtener cámaras' });
  }
});

/**
 * POST /camera
 * Registrar una nueva cámara
 */
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { name, type, url, location } = req.body;

    if (!name || !type) {
      return res.status(400).json({ error: 'Campos requeridos: name, type' });
    }

    const result = await db.query(
      `INSERT INTO cameras (user_id, name, type, url, location, status)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [req.user.id, name, type, url || null, JSON.stringify(location || {}), 'offline']
    );

    console.log(`✅ Cámara registrada: ${name} (${type})`);

    res.status(201).json({
      success: true,
      message: 'Cámara registrada exitosamente',
      camera: result.rows[0]
    });
  } catch (error) {
    console.error('Error registrando cámara:', error);
    res.status(500).json({ error: 'Error al registrar cámara' });
  }
});

/**
 * GET /camera/:id
 * Obtener información de una cámara específica
 */
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM cameras WHERE id = $1 AND user_id = $2',
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Cámara no encontrada' });
    }

    res.json({
      success: true,
      camera: result.rows[0]
    });
  } catch (error) {
    console.error('Error obteniendo cámara:', error);
    res.status(500).json({ error: 'Error al obtener cámara' });
  }
});

/**
 * PUT /camera/:id
 * Actualizar información de una cámara
 */
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { name, type, url, status, location } = req.body;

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
    if (url !== undefined) {
      updates.push(`url = $${paramCount++}`);
      values.push(url);
    }
    if (status) {
      updates.push(`status = $${paramCount++}`);
      values.push(status);
    }
    if (location) {
      updates.push(`location = $${paramCount++}`);
      values.push(JSON.stringify(location));
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No hay campos para actualizar' });
    }

    values.push(req.params.id, req.user.id);

    const result = await db.query(
      `UPDATE cameras SET ${updates.join(', ')}, updated_at = NOW()
       WHERE id = $${paramCount} AND user_id = $${paramCount + 1}
       RETURNING *`,
      values
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Cámara no encontrada' });
    }

    console.log(`✅ Cámara actualizada: ${result.rows[0].name}`);

    res.json({
      success: true,
      message: 'Cámara actualizada exitosamente',
      camera: result.rows[0]
    });
  } catch (error) {
    console.error('Error actualizando cámara:', error);
    res.status(500).json({ error: 'Error al actualizar cámara' });
  }
});

/**
 * DELETE /camera/:id
 * Eliminar una cámara
 */
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      'DELETE FROM cameras WHERE id = $1 AND user_id = $2 RETURNING *',
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Cámara no encontrada' });
    }

    console.log(`✅ Cámara eliminada: ${result.rows[0].name}`);

    res.json({
      success: true,
      message: 'Cámara eliminada exitosamente'
    });
  } catch (error) {
    console.error('Error eliminando cámara:', error);
    res.status(500).json({ error: 'Error al eliminar cámara' });
  }
});

/**
 * POST /camera/:id/capture-frame
 * Capturar un frame de la cámara (simplificado)
 */
router.post('/:id/capture-frame', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM cameras WHERE id = $1 AND user_id = $2',
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Cámara no encontrada' });
    }

    // TODO: Implementar captura real con FFmpeg
    console.log(`📸 Captura de frame solicitada para cámara ${req.params.id}`);

    res.json({
      success: true,
      message: 'Captura de frame en proceso',
      imagePath: '/media/placeholder.jpg'
    });
  } catch (error) {
    console.error('Error capturando frame:', error);
    res.status(500).json({ error: 'Error al capturar frame' });
  }
});

/**
 * POST /camera/:id/capture-video
 * Capturar un video de la cámara (simplificado)
 */
router.post('/:id/capture-video', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM cameras WHERE id = $1 AND user_id = $2',
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Cámara no encontrada' });
    }

    // TODO: Implementar captura real con FFmpeg
    console.log(`🎥 Captura de video solicitada para cámara ${req.params.id}`);

    res.json({
      success: true,
      message: 'Captura de video en proceso',
      videoPath: '/media/placeholder.mp4'
    });
  } catch (error) {
    console.error('Error capturando video:', error);
    res.status(500).json({ error: 'Error al capturar video' });
  }
});

module.exports = router;
