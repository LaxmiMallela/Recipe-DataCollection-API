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
    .then((res) => {
      if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
      }
      return res.json();
    })
    .then((newRecipe) => {
      if (!newRecipe || typeof newRecipe !== "object") {
        throw new Error("Invalid response from server");
      }
      setRecipes((prevRecipes) => [newRecipe, ...prevRecipes]);
    })
    .catch((err) => {
      console.error("Error adding recipe:", err);
      alert("Failed to add recipe. Please try again.");
    });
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



  return (
    <div className="container">
      <h1>🍲 My Recipes</h1>
      <RecipeForm addRecipe={addRecipe} />
      <RecipeList recipes={recipes} />
    </div>
  );
}

export default App;
