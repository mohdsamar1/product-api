const express = require("express");
const db = require("../db");
const redis = require("../redis");

const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", authMiddleware, async (req, res) => {
 const {
  search,
  category,
  minPrice,
  maxPrice,
  sort = "id",
  order = "asc"
} = req.query;

// ✅ SAFE numeric parsing
const cursor = Number(req.query.cursor) || 0;
const limit = Math.min(Number(req.query.limit) || 2, 50); // max 50


  // 1️⃣ Build cache key (all params matter)
  const cacheKey = `products:${search || ""}:${category || ""}:${minPrice || ""}:${maxPrice || ""}:${sort}:${order}:${cursor}:${limit}`;

  const cached = await redis.get(cacheKey);
if (cached) {
  console.log("Cache hit:", cacheKey);
  return res.json(JSON.parse(cached));
}


  // 2️⃣ Start building SQL parts
  let whereClauses = ["id > ?"];
  let values = [Number(cursor)];

  if (search) {
    whereClauses.push("name LIKE ?");
    values.push(`%${search}%`);
  }

  if (category) {
    whereClauses.push("category = ?");
    values.push(category);
  }

  if (minPrice) {
    whereClauses.push("price >= ?");
    values.push(Number(minPrice));
  }

  if (maxPrice) {
    whereClauses.push("price <= ?");
    values.push(Number(maxPrice));
  }

  // 3️⃣ Safe sorting (IMPORTANT)
  const allowedSortFields = ["id", "price", "created_at"];
  const sortField = allowedSortFields.includes(sort) ? sort : "id";
  const sortOrder = order.toLowerCase() === "desc" ? "DESC" : "ASC";

  const sql = `
    SELECT * FROM products
    WHERE ${whereClauses.join(" AND ")}
    ORDER BY ${sortField} ${sortOrder}
    LIMIT ?
  `;

  values.push(Number(limit));

  // 4️⃣ Run query
  db.query(sql, values, async (err, results) => {
    if (err) {
      return res.status(500).json(err);
    }

    // 5️⃣ Create next cursor
    let nextCursor = null;
    if (results.length > 0) {
      nextCursor = results[results.length - 1].id;
    }

    const response = {
      data: results,
      nextCursor
    };

    // 6️⃣ Cache response (safe even if Redis disabled)
    await redis.set(cacheKey, JSON.stringify(response), { EX: 60 });

    res.json(response);
  });
});

module.exports = router;
