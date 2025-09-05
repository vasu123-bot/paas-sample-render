const express = require("express");
const { Pool } = require("pg");

const app = express();

const path = require('path');
app.use(express.static(path.join(__dirname, 'public')));

const PORT = process.env.PORT || 3000;

// Middleware to parse JSON body
app.use(express.json());

// Database connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false,
});

// Root route
app.get("/", (req, res) => {
  res.send("✅ Digital Notice Board API is running!");
});

// 1. Get all notices
app.get("/notices", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM notices ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching notices");
  }
});

// 2. Add a new notice
app.post("/notices", async (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).send("Title and content are required");
  }
  try {
    const result = await pool.query(
      "INSERT INTO notices (title, content) VALUES ($1, $2) RETURNING *",
      [title, content]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error adding notice");
  }
});

// 3. Delete a notice (optional)
app.delete("/notices/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM notices WHERE id = $1", [id]);
    res.send("Notice deleted");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting notice");
  }
});

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date()
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
