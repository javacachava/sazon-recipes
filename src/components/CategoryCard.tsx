import Link from "next/link";
import type { Categoria } from "@/lib/types";

export function CategoryCard({
  categoria,
  count,
}: {
  categoria: Categoria;
  count?: number;
}) {
  return (
    <Link
      href={`/categorias/${categoria.slug}`}
      className="group flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-4 transition duration-200 hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg"
    >
      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-linear-to-br from-amber-100 to-rose-100 font-serif text-xl font-semibold text-orange-800">
        {categoria.nombre.charAt(0)}
      </span>

      <span className="flex min-w-0 flex-col">
        <span className="font-serif text-lg font-semibold text-stone-900 transition group-hover:text-orange-700">
          {categoria.nombre}
        </span>
        {categoria.descripcion && (
          <span className="truncate text-sm text-stone-500">
            {categoria.descripcion}
          </span>
        )}
        {typeof count === "number" && (
          <span className="mt-1 text-xs text-stone-400">
            {count} {count === 1 ? "receta" : "recetas"}
          </span>
        )}
      </span>
    </Link>
  );
}
