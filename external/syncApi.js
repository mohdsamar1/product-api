const axios = require("axios");

async function callExternalApi() {
  let attempts = 0;
  const MAX_RETRIES = 3;

  while (attempts < MAX_RETRIES) {
    try {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/posts",
        {
          timeout: 3000 // ⏱ 3 seconds timeout
        }
      );

      return response.data;
    } catch (err) {
      attempts++;
      console.log(`External API failed. Retry ${attempts}`);

      if (attempts === MAX_RETRIES) {
        throw new Error("External API failed after retries");
      }
    }
  }
}

module.exports = { callExternalApi };
