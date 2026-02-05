const axios = require("axios");
const redis = require("../redis");

const TOKEN_KEY = "oauth:access_token";

async function getAccessToken() {
  // 1️⃣ Check Redis first
  const cachedToken = await redis.get(TOKEN_KEY);
  if (cachedToken) {
    return cachedToken;
  }

  // 2️⃣ Request new token
  const response = await axios.post(
    `https://${process.env.OAUTH_DOMAIN}/oauth/token`,
    {
      client_id: process.env.OAUTH_CLIENT_ID,
      client_secret: process.env.OAUTH_CLIENT_SECRET,
      audience: process.env.OAUTH_AUDIENCE,
      grant_type: "client_credentials"
    }
  );

  const accessToken = response.data.access_token;
  const expiresIn = response.data.expires_in;

  // 3️⃣ Cache token with expiry
  await redis.set(TOKEN_KEY, accessToken, {
    EX: expiresIn - 60 // refresh 1 min early
  });

  return accessToken;
}

module.exports = { getAccessToken };
