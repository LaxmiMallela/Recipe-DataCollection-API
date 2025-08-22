import React, { useState } from "react";

function RecipeForm({ addRecipe }) {
  const [form, setForm] = useState({
    cuisine: "",
    title: "",
    rating: "",
    prep_time: "",
    cook_time: "",
    total_time: "",
    description: "",
    serves: "",
    nutrients: {
      calories: "",
      fatContent: "",
      fiberContent: "",
      sugarContent: "",
      sodiumContent: "",
      proteinContent: "",
      cholesterolContent: "",
      carbohydrateContent: "",
      saturatedFatContent: "",
      unsaturatedFatContent: "",
    },
  });

  // Handle input
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (Object.keys(form.nutrients).includes(name)) {
      setForm({
        ...form,
        nutrients: { ...form.nutrients, [name]: value },
      });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    addRecipe(form);
    setForm({
      cuisine: "",
      title: "",
      rating: "",
      prep_time: "",
      cook_time: "",
      total_time: "",
      description: "",
      serves: "",
      nutrients: {
        calories: "",
        fatContent: "",
        fiberContent: "",
        sugarContent: "",
        sodiumContent: "",
        proteinContent: "",
        cholesterolContent: "",
        carbohydrateContent: "",
        saturatedFatContent: "",
        unsaturatedFatContent: "",
      },
    });
  };

  return (
    <form className="recipe-form" onSubmit={handleSubmit}>
      <h4>Add a New Recipe</h4>

      <input
        name="title"
        placeholder="Recipe Title"
        value={form.title}
        onChange={handleChange}
        required
      />

      <input
        name="cuisine"
        placeholder="Cuisine"
        value={form.cuisine}
        onChange={handleChange}
      />

      <input
        type="number"
        step="0.1"
        name="rating"
        placeholder="Rating (0-5)"
        value={form.rating}
        onChange={handleChange}
      />

      <input
        type="number"
        name="prep_time"
        placeholder="Prep Time (mins)"
        value={form.prep_time}
        onChange={handleChange}
      />

      <input
        type="number"
        name="cook_time"
        placeholder="Cook Time (mins)"
        value={form.cook_time}
        onChange={handleChange}
      />

      <input
        type="number"
        name="total_time"
        placeholder="Total Time (mins)"
        value={form.total_time}
        onChange={handleChange}
      />

      <input
        name="serves"
        placeholder="Serves (e.g. 2 people)"
        value={form.serves}
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Recipe Description"
        value={form.description}
        onChange={handleChange}
      />

      <h4>Nutrients</h4>
      <div className="nutrient-grid">
        {Object.keys(form.nutrients).map((key) => (
          <input
            key={key}
            name={key}
            placeholder={key}
            value={form.nutrients[key]}
            onChange={handleChange}
          />
        ))}
      </div>

      <button type="submit">➕ Add Recipe</button>
    </form>
  );
}

export default RecipeForm;
