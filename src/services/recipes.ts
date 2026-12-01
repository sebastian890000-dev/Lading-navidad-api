import { cacheLife } from "next/cache";
import type { Recipe } from "@/types/recipe";

// API gratis, sin clave: https://www.themealdb.com/api.php
const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=christmas";

type MealDbMeal = Record<string, string | null>;

function toRecipe(meal: MealDbMeal): Recipe {
  const ingredients: Recipe["ingredients"] = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]?.trim();
    if (name) ingredients.push({ name, measure: meal[`strMeasure${i}`]?.trim() ?? "" });
  }

  return {
    id: meal.idMeal ?? "",
    name: meal.strMeal ?? "",
    category: meal.strCategory ?? "",
    area: meal.strArea ?? "",
    image: meal.strMealThumb ?? "",
    instructions: meal.strInstructions ?? "",
    ingredients,
    video: meal.strYoutube || null,
  };
}

export async function getChristmasRecipes(): Promise<Recipe[]> {
  "use cache";
  cacheLife("days");

  const res = await fetch(API_URL);
  if (!res.ok) throw new Error(`TheMealDB respondió ${res.status}`);

  const data: { meals: MealDbMeal[] | null } = await res.json();
  return (data.meals ?? []).map(toRecipe);
}
