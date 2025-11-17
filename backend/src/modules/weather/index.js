/**
 * AgroSegure Lite - Módulo de Clima
 */

const express = require('express');
const axios = require('axios');
const router = express.Router();
const config = require('../../core/config');
const { authenticateToken } = require('../../core/utils/auth');

/**
 * GET /weather
 * Obtener información del clima actual
 */
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { lat, lon } = req.query;

    if (!lat || !lon) {
      return res.status(400).json({ error: 'Parámetros requeridos: lat, lon' });
    }

    // Si no hay API key configurada, devolver datos mock
    if (!config.WEATHER_API_KEY) {
      return res.json({
        success: true,
        weather: {
          temperature: 22,
          humidity: 65,
          description: 'Parcialmente nublado',
          wind_speed: 12,
          location: { lat: parseFloat(lat), lon: parseFloat(lon) }
        },
        note: 'Datos de ejemplo - Configure WEATHER_API_KEY para datos reales'
      });
    }

    // Llamar a API de clima (ejemplo con OpenWeatherMap)
    const response = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
      params: {
        lat,
        lon,
        appid: config.WEATHER_API_KEY,
        units: 'metric',
        lang: 'es'
      }
    });

    const data = response.data;

    res.json({
      success: true,
      weather: {
        temperature: data.main.temp,
        humidity: data.main.humidity,
        description: data.weather[0].description,
        wind_speed: data.wind.speed,
        location: { lat: data.coord.lat, lon: data.coord.lon }
      }
    });

  } catch (error) {
    console.error('Error obteniendo clima:', error);
    res.status(500).json({ error: 'Error al obtener información del clima' });
  }
});

/**
 * GET /weather/forecast
 * Obtener pronóstico del clima
 */
router.get('/forecast', authenticateToken, async (req, res) => {
  try {
    const { lat, lon } = req.query;

    if (!lat || !lon) {
      return res.status(400).json({ error: 'Parámetros requeridos: lat, lon' });
    }

    // Si no hay API key configurada, devolver datos mock
    if (!config.WEATHER_API_KEY) {
      return res.json({
        success: true,
        forecast: [
          { date: new Date().toISOString(), temp: 22, description: 'Soleado' },
          { date: new Date(Date.now() + 86400000).toISOString(), temp: 24, description: 'Parcialmente nublado' },
          { date: new Date(Date.now() + 172800000).toISOString(), temp: 20, description: 'Lluvia' }
        ],
        note: 'Datos de ejemplo - Configure WEATHER_API_KEY para datos reales'
      });
    }

    // Llamar a API de pronóstico
    const response = await axios.get('https://api.openweathermap.org/data/2.5/forecast', {
      params: {
        lat,
        lon,
        appid: config.WEATHER_API_KEY,
        units: 'metric',
        lang: 'es'
      }
    });

    const forecast = response.data.list.slice(0, 8).map(item => ({
      date: item.dt_txt,
      temp: item.main.temp,
      description: item.weather[0].description,
      humidity: item.main.humidity
    }));

    res.json({
      success: true,
      forecast
    });

  } catch (error) {
    console.error('Error obteniendo pronóstico:', error);
    res.status(500).json({ error: 'Error al obtener pronóstico del clima' });
  }
});

module.exports = router;
