const express = require("express");
const cors = require("cors");
require("dotenv").config();
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Get all recipes
app.get("/api/recipes", (req, res) => {
  db.query("SELECT * FROM recipes ORDER BY created_at DESC", (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(results);
  });
});

// Insert new recipe
app.post("/api/recipes", (req, res) => {
  const {
    cuisine,
    title,
    rating,
    prep_time,
    cook_time,
    total_time,
    description,
    nutrients,
    serves,
  } = req.body;

  db.query(
    `INSERT INTO recipes 
     (cuisine, title, rating, prep_time, cook_time, total_time, description, nutrients, serves)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      cuisine,
      title,
      rating,
      prep_time,
      cook_time,
      total_time,
      description,
      nutrients ? JSON.stringify(nutrients) : null,
      serves,
    ],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: "Insert failed" });
      }
      res.json({ id: result.insertId, message: "Recipe added successfully" });
    }
  );
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
