import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RecipeCard } from "@/components/RecipeCard";
import {
  getCategorias,
  getCategoriaBySlug,
  getRecetas,
} from "@/lib/supabase/queries";

export const revalidate = 300;
export const dynamicParams = true;

// Ruta dinámica 2: /categorias/[slug]
export async function generateStaticParams() {
  try {
    const categorias = await getCategorias();
    return categorias.map((categoria) => ({ slug: categoria.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const categoria = await getCategoriaBySlug(slug);

  if (!categoria) return { title: "Categoría no encontrada" };

  return {
    title: categoria.nombre,
    description: categoria.descripcion ?? `Recetas de ${categoria.nombre}`,
  };
}

export default async function CategoriaDetallePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const categoria = await getCategoriaBySlug(slug);

  if (!categoria) notFound();

  const recetas = await getRecetas({ categoriaId: categoria.id });

  return (
    <div className="flex flex-col gap-8">
      <nav className="text-sm text-stone-500">
        <Link href="/categorias" className="hover:text-orange-700">
          Categorías
        </Link>
        <span className="mx-1.5" aria-hidden>
          /
        </span>
        <span className="text-stone-700">{categoria.nombre}</span>
      </nav>

      <header className="flex flex-col items-start gap-5 rounded-3xl border border-stone-200 bg-linear-to-br from-amber-50 to-rose-50 p-8 sm:flex-row sm:items-center">
        <span className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-white text-4xl shadow-sm">
          {categoria.emoji ?? "🍽️"}
        </span>
        <div>
          <h1 className="font-serif text-3xl font-semibold text-stone-900 sm:text-4xl">
            {categoria.nombre}
          </h1>
          {categoria.descripcion && (
            <p className="mt-1 text-stone-600">{categoria.descripcion}</p>
          )}
          <p className="mt-1 text-sm text-stone-400">
            {recetas.length} {recetas.length === 1 ? "receta" : "recetas"}
          </p>
        </div>
      </header>

      {recetas.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center text-stone-500">
          Todavía no hay recetas en esta categoría.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recetas.map((receta) => (
            <RecipeCard key={receta.id} receta={receta} />
          ))}
        </div>
      )}
    </div>
  );
}
