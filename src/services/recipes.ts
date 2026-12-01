import { cacheLife } from "next/cache";
import type { Recipe } from "@/types/recipe";
import {
  CATEGORIAS_ES,
  INGREDIENTES_ES,
  RECETAS_ES,
  traducirMedida,
} from "@/data/recetas-es";

// API gratis, sin clave: https://www.themealdb.com/api.php
const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=christmas";

type MealDbMeal = Record<string, string | null>;

const es = (dict: Record<string, string>, text: string) => dict[text.toLowerCase()] ?? text;

function toRecipe(meal: MealDbMeal): Recipe {
  const id = meal.idMeal ?? "";
  const traduccion = RECETAS_ES[id];

  const ingredients: Recipe["ingredients"] = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]?.trim();
    if (name) {
      ingredients.push({
        name: es(INGREDIENTES_ES, name),
        measure: traducirMedida(meal[`strMeasure${i}`]?.trim() ?? ""),
      });
    }
  }

  return {
    id,
    name: traduccion?.name ?? meal.strMeal ?? "",
    category: es(CATEGORIAS_ES, meal.strCategory ?? ""),
    area: es(CATEGORIAS_ES, meal.strArea ?? ""),
    image: meal.strMealThumb ?? "",
    instructions: traduccion?.instructions ?? meal.strInstructions ?? "",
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
