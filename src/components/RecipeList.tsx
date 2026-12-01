import { getChristmasRecipes } from "@/services/recipes";
import RecipeCard from "./RecipeCard";

export default async function RecipeList() {
  let recipes;
  try {
    recipes = await getChristmasRecipes();
  } catch {
    return (
      <p className="text-center text-snow/70">
        No pudimos cargar las recetas ahora mismo. Intenta de nuevo más tarde. ❄️
      </p>
    );
  }

  if (recipes.length === 0) {
    return <p className="text-center text-snow/70">No encontramos recetas navideñas.</p>;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {recipes.map((r) => (
        <RecipeCard key={r.id} recipe={r} />
      ))}
    </div>
  );
}
