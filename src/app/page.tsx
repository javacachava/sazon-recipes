import Link from "next/link";
import { RecipeCard } from "@/components/RecipeCard";
import { CategoryCard } from "@/components/CategoryCard";
import { getCategorias, getRecetas } from "@/lib/supabase/queries";

// ISR: la página se regenera como máximo cada 5 minutos.
export const revalidate = 300;

export default async function HomePage() {
  // Server Component: los datos se leen desde Supabase en el servidor.
  const [destacadas, categorias, recientes] = await Promise.all([
    getRecetas({ destacadas: true, limit: 3 }),
    getCategorias(),
    getRecetas({ limit: 6 }),
  ]);

  return (
    <div className="flex flex-col gap-20">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-stone-200 bg-linear-to-br from-amber-50 via-orange-50 to-rose-50 px-6 py-16 text-center sm:px-12 sm:py-24">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-orange-700">
          Recetario de cocina casera
        </p>
        <h1 className="mx-auto max-w-3xl font-serif text-4xl font-semibold leading-[1.1] text-stone-900 sm:text-6xl">
          Cocina algo rico hoy, sin complicarte
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-stone-600">
          Recetas probadas, ingredientes que encuentras en cualquier tienda y
          pasos claros. Elige una categoría y manos a la obra.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href="/recetas"
            className="rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700"
          >
            Ver todas las recetas
          </Link>
          <Link
            href="/categorias"
            className="rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-800 transition hover:border-stone-400"
          >
            Explorar categorías
          </Link>
        </div>
      </section>

      {/* Recetas destacadas */}
      <section>
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-stone-900 sm:text-3xl">
              Recetas destacadas
            </h2>
            <p className="mt-1 text-stone-600">
              Las favoritas de la comunidad esta semana.
            </p>
          </div>
          <Link
            href="/recetas"
            className="hidden shrink-0 text-sm font-medium text-orange-700 hover:underline sm:block"
          >
            Ver todas →
          </Link>
        </div>

        {destacadas.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destacadas.map((receta) => (
              <RecipeCard key={receta.id} receta={receta} />
            ))}
          </div>
        ) : (
          <EmptyState />
        )}
      </section>

      {/* Categorías */}
      <section>
        <h2 className="mb-7 font-serif text-2xl font-semibold text-stone-900 sm:text-3xl">
          Explora por categoría
        </h2>
        {categorias.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categorias.map((categoria) => (
              <CategoryCard key={categoria.id} categoria={categoria} />
            ))}
          </div>
        ) : (
          <EmptyState />
        )}
      </section>

      {/* Recientes */}
      <section>
        <h2 className="mb-7 font-serif text-2xl font-semibold text-stone-900 sm:text-3xl">
          Añadidas recientemente
        </h2>
        {recientes.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recientes.map((receta) => (
              <RecipeCard key={receta.id} receta={receta} />
            ))}
          </div>
        ) : (
          <EmptyState />
        )}
      </section>
    </div>
  );
}

function EmptyState() {
  return (
    <p className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center text-stone-500">
      No hay datos para mostrar todavía. Ejecuta{" "}
      <code className="font-mono text-sm">supabase/schema.sql</code> en tu
      proyecto de Supabase para poblar la base de datos.
    </p>
  );
}
