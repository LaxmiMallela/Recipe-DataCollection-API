import React, { useState, useEffect } from "react";
import RecipeForm from "./components/RecipeForm";
import RecipeList from "./components/RecipeList";
import "./App.css";

function App() {
  const [recipes, setRecipes] = useState([]);

  // Fetch recipes from backend
  useEffect(() => {
    fetch("https://recipe-datacollection-api-backend.onrender.com/api/recipes")
      .then((res) => res.json())
      .then((data) => setRecipes(data))
      .catch((err) => console.error("Error fetching recipes:", err));
  }, []);

  // Add recipe
  const addRecipe = (recipe) => {
    fetch("https://recipe-datacollection-api-backend.onrender.com/api/recipes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(recipe),
    })
      .then((res) => res.json())
      .then((newRecipe) => {
        // ✅ Use functional update to prevent stale state
        setRecipes((prevRecipes) => [newRecipe, ...prevRecipes]);
      })
      .catch((err) => console.error("Error adding recipe:", err));
  };

  return (
    <div className="container">
      <h1>🍲 My Recipes</h1>
      <RecipeForm addRecipe={addRecipe} />
      <RecipeList recipes={recipes} />
    </div>
  );
}

export default App;
