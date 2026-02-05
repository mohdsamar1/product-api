const express = require("express");
const app = express();

app.use(express.json());
const productRoutes = require("./routes/products");
app.use("/products", productRoutes);
const limiter = require("./middleware/rateLimiter");
app.use(limiter);
const { callExternalApi } = require("./external/syncApi");

app.get("/external-data", async (req, res) => {
  try {
    const data = await callExternalApi();
    res.json(data.slice(0, 5)); // return only 5 items
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
const { webhookHandler } = require("./external/webhook");

app.post("/webhook", webhookHandler);


module.exports = app;
