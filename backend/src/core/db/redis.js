/**
 * AgroSegure Lite - Cliente Redis
 */

const { createClient } = require('redis');
const config = require('../config');

const redisClient = createClient({
  url: `redis://${config.REDIS.host}:${config.REDIS.port}`
});

redisClient.on('error', (err) => {
  console.error('❌ Redis Client Error:', err);
});

redisClient.on('connect', () => {
  console.log('✅ Conectado a Redis');
});

async function connectRedis() {
  try {
    await redisClient.connect();
  } catch (error) {
    console.error('❌ Error conectando a Redis:', error);
    throw error;
  }
}

module.exports = {
  redisClient,
  connectRedis,
};
