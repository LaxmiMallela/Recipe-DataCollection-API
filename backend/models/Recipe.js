const db = require('../db');

// Get all recipes
const getAllRecipes = () => {
  return db.promise().query('SELECT * FROM recipes ORDER BY created_at DESC');
};

// Insert new recipe
const createRecipe = (cuisine, title, rating, prep_time, cook_time, total_time, description, nutrients, serves) => {
  return db.promise().query(
    `INSERT INTO recipes (cuisine, title, rating, prep_time, cook_time, total_time, description, nutrients, serves) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [cuisine, title, rating, prep_time, cook_time, total_time, description, JSON.stringify(nutrients), serves]
  );
};

module.exports = { getAllRecipes, createRecipe };