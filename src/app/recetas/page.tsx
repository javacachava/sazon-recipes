import Link from "next/link";
import type { Metadata } from "next";
import { RecipeCard } from "@/components/RecipeCard";
import { getRecetas } from "@/lib/supabase/queries";
import type { Dificultad } from "@/lib/types";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Todas las recetas",
  description: "Explora el recetario completo y filtra por dificultad.",
};

const NIVELES: Dificultad[] = ["Fácil", "Media", "Difícil"];

export default async function RecetasPage({
  searchParams,
}: {
  searchParams: Promise<{ dificultad?: string }>;
}) {
  const { dificultad } = await searchParams;
  const activa = NIVELES.find((nivel) => nivel === dificultad);

  const recetas = await getRecetas(activa ? { dificultad: activa } : undefined);

  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="font-serif text-3xl font-semibold text-stone-900 sm:text-4xl">
          Todas las recetas
        </h1>
        <p className="mt-2 text-stone-600">
          {recetas.length} {recetas.length === 1 ? "receta" : "recetas"}
          {activa ? ` con dificultad "${activa}"` : " en el recetario"}.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        <FilterPill label="Todas" href="/recetas" active={!activa} />
        {NIVELES.map((nivel) => (
          <FilterPill
            key={nivel}
            label={nivel}
            href={`/recetas?dificultad=${encodeURIComponent(nivel)}`}
            active={activa === nivel}
          />
        ))}
      </div>

      {recetas.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center text-stone-500">
          No hay recetas que coincidan con este filtro.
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

function FilterPill({
  label,
  href,
  active,
}: {
  label: string;
  href: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
        active
          ? "border-orange-600 bg-orange-600 text-white"
          : "border-stone-300 bg-white text-stone-700 hover:border-stone-400"
      }`}
    >
      {label}
    </Link>
  );
}
