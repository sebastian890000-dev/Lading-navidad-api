import { Suspense } from "react";
import RecipeList from "./RecipeList";
import RecipesSkeleton from "./RecipesSkeleton";

export default function Recipes() {
  return (
    <section id="recetas" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-center font-display text-4xl font-bold text-snow sm:text-5xl">
        Recetas para la cena navideña
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-center text-snow/70">
        Recetas reales traídas en vivo desde la API gratuita de{" "}
        <a
          href="https://www.themealdb.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gold underline underline-offset-4"
        >
          TheMealDB
        </a>
        .
      </p>
      <div className="mt-10">
        <Suspense fallback={<RecipesSkeleton />}>
          <RecipeList />
        </Suspense>
      </div>
    </section>
  );
}
