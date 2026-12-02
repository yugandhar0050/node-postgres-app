
const express = require("express");
const { Pool } = require("pg");

const app = express();
const port = 3000;

const pool = new Pool({
  host: process.env.DB_HOST || "db",
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "postgres123",
  database: process.env.DB_NAME || "company",
  port: 5432
});

app.get("/", (req, res) => {
  res.send("Welcome to Node.js Docker Compose Application!");
});

app.get("/health", (req, res) => {
  res.json({ status: "Node.js application running" });
});

app.get("/db", async (req, res) => {
  try {
    const result = await pool.query("SELECT current_database()");
    res.json({
      status: "Database connected",
      database: result.rows[0].current_database
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Server running on port ${port}`);
});
