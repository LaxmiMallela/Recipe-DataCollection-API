import React from "react";

function RecipeList({ recipes }) {
  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  return (
    <div>
      <h2>📖 Recipe Collection</h2>
      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <div key={recipe.id} className="recipe-card">
            <h3 className="recipe-title">{recipe.title}</h3>
            <p className="recipe-desc">{recipe.description}</p>
            <div className="recipe-info">
              <span>⭐ {recipe.rating || "N/A"}</span>
              <span>{recipe.cuisine}</span>
              <span>⏱ {recipe.total_time || 0} mins</span>
              <span>📅 {formatDate(recipe.created_at)}</span>
            </div>
            <div className="nutrient-box">
              <h4>Nutrients</h4>
              <table className="nutrient-table">
                <tbody>
                  {recipe.nutrients &&
                    Object.entries(recipe.nutrients)
                      .filter(([_, value]) => value) // ✅ Only show non-empty values
                      .map(([k, v]) => (
                        <tr key={k}>
                          <td>{k}</td>
                          <td>{v}</td>
                        </tr>
                      ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecipeList;
