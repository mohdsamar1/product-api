const { getAccessToken } = require("../auth/oauth");

async function authMiddleware(req, res, next) {
  try {
    const token = await getAccessToken();
    req.accessToken = token;
    next();
  } catch (err) {
    
    res.status(401).json({ message: "Auth failed" });
  }
}

module.exports = authMiddleware;
