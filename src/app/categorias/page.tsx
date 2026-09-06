import type { Metadata } from "next";
import { CategoryCard } from "@/components/CategoryCard";
import { getCategorias, getRecetas } from "@/lib/supabase/queries";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Categorías",
  description: "Todas las categorías del recetario Sazón.",
};

export default async function CategoriasPage() {
  const [categorias, recetas] = await Promise.all([
    getCategorias(),
    getRecetas(),
  ]);

  // Conteo de recetas por categoría.
  const conteo = new Map<string, number>();
  for (const receta of recetas) {
    if (!receta.categoria_id) continue;
    conteo.set(receta.categoria_id, (conteo.get(receta.categoria_id) ?? 0) + 1);
  }

  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="font-serif text-3xl font-semibold text-stone-900 sm:text-4xl">
          Categorías
        </h1>
        <p className="mt-2 text-stone-600">
          Encuentra recetas por tipo de plato.
        </p>
      </header>

      {categorias.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center text-stone-500">
          No hay categorías todavía. Ejecuta{" "}
          <code className="font-mono text-sm">supabase/schema.sql</code>.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categorias.map((categoria) => (
            <CategoryCard
              key={categoria.id}
              categoria={categoria}
              count={conteo.get(categoria.id) ?? 0}
            />
          ))}
        </div>
      )}
    </div>
  );
}
