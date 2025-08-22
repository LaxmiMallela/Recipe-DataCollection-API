const express = require('express');
const router = express.Router();
const Recipe = require('../models/Recipe');

// ✅ GET all recipes
router.get('/', async (req, res) => {
  try {
    const [rows] = await Recipe.getAllRecipes();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ POST new recipe
router.post('/', async (req, res) => {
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

  try {
    const [result] = await Recipe.createRecipe(
      cuisine,
      title,
      rating,
      prep_time,
      cook_time,
      total_time,
      description,
      nutrients,
      serves
    );

    res.json({ id: result.insertId, message: 'Recipe added successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;