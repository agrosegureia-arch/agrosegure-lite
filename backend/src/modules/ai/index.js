/**
 * AgroSegure Lite - Módulo de IA
 */

const express = require('express');
const router = express.Router();
const db = require('../../core/db/postgres');
const { redisClient } = require('../../core/db/redis');
const { authenticateToken } = require('../../core/utils/auth');

/**
 * GET /ai/detections
 * Obtener todas las detecciones de IA del usuario
 */
router.get('/detections', authenticateToken, async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;

    const result = await db.query(
      `SELECT d.* FROM ai_detections d
       INNER JOIN cameras c ON d.camera_id = c.id
       WHERE c.user_id = $1
       ORDER BY d.timestamp DESC
       LIMIT $2`,
      [req.user.id, limit]
    );

    res.json({
      success: true,
      detections: result.rows
    });
  } catch (error) {
    console.error('Error obteniendo detecciones:', error);
    res.status(500).json({ error: 'Error al obtener detecciones' });
  }
});

/**
 * GET /ai/detections/:id
 * Obtener una detección específica
 */
router.get('/detections/:id', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT d.* FROM ai_detections d
       INNER JOIN cameras c ON d.camera_id = c.id
       WHERE d.id = $1 AND c.user_id = $2`,
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Detección no encontrada' });
    }

    res.json({
      success: true,
      detection: result.rows[0]
    });
  } catch (error) {
    console.error('Error obteniendo detección:', error);
    res.status(500).json({ error: 'Error al obtener detección' });
  }
});

/**
 * POST /ai/verify
 * Solicitar verificación de IA para una cámara y sensor
 */
router.post('/verify', authenticateToken, async (req, res) => {
  try {
    const { camera_id, sensor_id } = req.body;

    if (!camera_id || !sensor_id) {
      return res.status(400).json({ error: 'Campos requeridos: camera_id, sensor_id' });
    }

    // Verificar que la cámara pertenece al usuario
    const cameraResult = await db.query(
      'SELECT * FROM cameras WHERE id = $1 AND user_id = $2',
      [camera_id, req.user.id]
    );

    if (cameraResult.rows.length === 0) {
      return res.status(404).json({ error: 'Cámara no encontrada' });
    }

    // Verificar que el sensor pertenece al usuario
    const sensorResult = await db.query(
      'SELECT * FROM sensors WHERE id = $1 AND user_id = $2',
      [sensor_id, req.user.id]
    );

    if (sensorResult.rows.length === 0) {
      return res.status(404).json({ error: 'Sensor no encontrado' });
    }

    // Publicar solicitud de verificación en Redis
    const message = JSON.stringify({ camera_id, sensor_id });
    await redisClient.publish('ai/verification/request', message);

    console.log(`✅ Solicitud de verificación IA enviada: Cámara=${camera_id}, Sensor=${sensor_id}`);

    res.json({
      success: true,
      message: 'Solicitud de verificación enviada al servicio de IA'
    });
  } catch (error) {
    console.error('Error solicitando verificación:', error);
    res.status(500).json({ error: 'Error al solicitar verificación' });
  }
});

/**
 * GET /ai/stats
 * Obtener estadísticas de detecciones
 */
router.get('/stats', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT 
        COUNT(*) as total_detections,
        COUNT(CASE WHEN hostile_presence = true THEN 1 END) as hostile_detections,
        COUNT(CASE WHEN threat_level = 'hostile' THEN 1 END) as high_threat,
        COUNT(CASE WHEN threat_level = 'medium' THEN 1 END) as medium_threat,
        COUNT(CASE WHEN threat_level = 'low' THEN 1 END) as low_threat
       FROM ai_detections d
       INNER JOIN cameras c ON d.camera_id = c.id
       WHERE c.user_id = $1`,
      [req.user.id]
    );

    res.json({
      success: true,
      stats: result.rows[0]
    });
  } catch (error) {
    console.error('Error obteniendo estadísticas:', error);
    res.status(500).json({ error: 'Error al obtener estadísticas' });
  }
});

module.exports = router;
