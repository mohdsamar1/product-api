let redisClient = null;

async function initRedis() {
  // If no REDIS_URL, skip Redis completely
  if (!process.env.REDIS_URL) {
    console.log("Redis disabled for local development");
    return;
  }

  try {
    const redis = require("redis");

    redisClient = redis.createClient({
      url: process.env.REDIS_URL
    });

    redisClient.on("error", () => {
      console.log("Redis connection failed (ignored)");
    });

    await redisClient.connect();
    console.log("Redis connected");
  } catch (err) {
    console.log("Redis disabled");
  }
}

// Initialize once
initRedis();

module.exports = {
  async get(key) {
    if (!redisClient) return null;
    return redisClient.get(key);
  },

  async set(key, value, options) {
    if (!redisClient) return null;
    return redisClient.set(key, value, options);
  }
};
