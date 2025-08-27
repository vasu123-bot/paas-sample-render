const express = require("express");
const { Pool } = require("pg");

const app = express();
const PORT = process.env.PORT || 3000;

let pool;
if (process.env.DATABASE_URL) {
  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  });
}

app.get("/", async (req, res) => {
  if (!pool) {
    return res.send("✅ Hello from Render PaaS Sample App! <br> (No DB connected locally)");
  }

  try {
    const result = await pool.query("SELECT NOW() as time");
    res.send(`✅ Hello from Render PaaS Sample App! <br> DB Time: ${result.rows[0].time}`);
  } catch (err) {
    console.error(err);
    res.status(500).send("❌ Database connection error");
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
