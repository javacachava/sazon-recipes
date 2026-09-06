import Link from "next/link";
import { SmartImage } from "./SmartImage";
import type { RecetaConCategoria } from "@/lib/types";

export function RecipeCard({ receta }: { receta: RecetaConCategoria }) {
  return (
    <Link
      href={`/recetas/${receta.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg"
    >
      <SmartImage
        src={receta.imagen_url}
        alt={receta.titulo}
        emoji={receta.categoria?.emoji}
        className="aspect-[4/3] w-full"
      />

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500">
          {receta.categoria && (
            <span className="rounded-full bg-orange-50 px-2 py-0.5 font-medium text-orange-700">
              {receta.categoria.nombre}
            </span>
          )}
          <span>{receta.tiempo_minutos} min</span>
          <span aria-hidden>·</span>
          <span>{receta.dificultad}</span>
        </div>

        <h3 className="font-serif text-lg font-semibold leading-snug text-stone-900 transition group-hover:text-orange-700">
          {receta.titulo}
        </h3>

        <p className="line-clamp-2 text-sm text-stone-600">{receta.descripcion}</p>
      </div>
    </Link>
  );
}
