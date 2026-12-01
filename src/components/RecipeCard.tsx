import Image from "next/image";
import type { Recipe } from "@/types/recipe";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-snow text-pine shadow-xl">
      <div className="relative aspect-[4/3]">
        <Image
          src={recipe.image}
          alt={recipe.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full bg-berry px-3 py-1 text-xs font-semibold text-white">
          {recipe.category} · {recipe.area}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-lg font-bold">{recipe.name}</h3>
        <p className="text-sm text-pine/70">{recipe.ingredients.length} ingredientes</p>
        <ul className="flex flex-wrap gap-1.5">
          {recipe.ingredients.slice(0, 5).map((ing) => (
            <li key={ing.name} className="rounded-full bg-pine/10 px-2 py-0.5 text-xs">
              {ing.name}
            </li>
          ))}
        </ul>
        <details className="mt-auto text-sm">
          <summary className="cursor-pointer font-semibold text-berry">Ver receta completa</summary>
          <div className="mt-2 max-h-64 overflow-y-auto text-pine/80">
            <h4 className="font-semibold text-pine">Ingredientes</h4>
            <ul className="mt-1 list-disc pl-5">
              {recipe.ingredients.map((ing) => (
                <li key={ing.name}>
                  {ing.measure && <span className="font-medium">{ing.measure} </span>}
                  {ing.name}
                </li>
              ))}
            </ul>
            <h4 className="mt-3 font-semibold text-pine">Preparación</h4>
            <p className="mt-1 whitespace-pre-line">{recipe.instructions}</p>
          </div>
        </details>
        {recipe.video && (
          <a
            href={recipe.video}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-pine underline underline-offset-4 hover:text-berry"
          >
            ▶ Ver video
          </a>
        )}
      </div>
    </article>
  );
}
