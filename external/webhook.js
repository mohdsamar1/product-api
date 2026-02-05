const redis = require("../redis");

async function webhookHandler(req, res) {
  const eventId = req.headers["x-event-id"];

  // ❌ No event ID → reject
  if (!eventId) {
    return res.status(400).json({ message: "Missing event ID" });
  }

  // ✅ Idempotency check
  const alreadyProcessed = await redis.get(`webhook:${eventId}`);
  if (alreadyProcessed) {
    return res.status(200).json({ message: "Duplicate event ignored" });
  }

  // ✅ Mark event as processed
  await redis.set(`webhook:${eventId}`, "processed", { EX: 3600 });

  // 👉 Process webhook logic here
  console.log("Processing webhook event:", eventId);

  res.status(200).json({ message: "Webhook processed" });
}

module.exports = { webhookHandler };
