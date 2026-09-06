import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SmartImage } from "@/components/SmartImage";
import { RecipeCard } from "@/components/RecipeCard";
import { getRecetas, getRecetaBySlug } from "@/lib/supabase/queries";

export const revalidate = 300;
export const dynamicParams = true;

// Ruta dinámica 1: /recetas/[slug]
// Pre-genera las páginas de las recetas existentes en tiempo de build.
export async function generateStaticParams() {
  try {
    const recetas = await getRecetas();
    return recetas.map((receta) => ({ slug: receta.slug }));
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
  const receta = await getRecetaBySlug(slug);

  if (!receta) return { title: "Receta no encontrada" };

  return {
    title: receta.titulo,
    description: receta.descripcion,
  };
}

export default async function RecetaDetallePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const receta = await getRecetaBySlug(slug);

  if (!receta) notFound();

  const relacionadas = (
    receta.categoria_id
      ? await getRecetas({ categoriaId: receta.categoria_id, limit: 4 })
      : []
  )
    .filter((otra) => otra.id !== receta.id)
    .slice(0, 3);

  return (
    <article className="flex flex-col gap-12">
      <nav className="text-sm text-stone-500">
        <Link href="/recetas" className="hover:text-orange-700">
          Recetas
        </Link>
        {receta.categoria && (
          <>
            <span className="mx-1.5" aria-hidden>
              /
            </span>
            <Link
              href={`/categorias/${receta.categoria.slug}`}
              className="hover:text-orange-700"
            >
              {receta.categoria.nombre}
            </Link>
          </>
        )}
        <span className="mx-1.5" aria-hidden>
          /
        </span>
        <span className="text-stone-700">{receta.titulo}</span>
      </nav>

      <header className="grid gap-8 lg:grid-cols-2">
        <SmartImage
          src={receta.imagen_url}
          alt={receta.titulo}
          emoji={receta.categoria?.emoji}
          className="aspect-[4/3] w-full rounded-3xl border border-stone-200"
        />

        <div className="flex flex-col justify-center gap-4">
          {receta.categoria && (
            <Link
              href={`/categorias/${receta.categoria.slug}`}
              className="w-fit rounded-full bg-orange-50 px-3 py-1 text-sm font-medium text-orange-700"
            >
              {receta.categoria.emoji} {receta.categoria.nombre}
            </Link>
          )}

          <h1 className="font-serif text-4xl font-semibold leading-tight text-stone-900">
            {receta.titulo}
          </h1>
          <p className="text-lg text-stone-600">{receta.descripcion}</p>

          <dl className="mt-2 grid grid-cols-3 gap-3 text-center">
            <Stat label="Tiempo" value={`${receta.tiempo_minutos} min`} />
            <Stat label="Porciones" value={String(receta.porciones)} />
            <Stat label="Dificultad" value={receta.dificultad} />
          </dl>
        </div>
      </header>

      <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <section>
          <h2 className="mb-5 font-serif text-2xl font-semibold text-stone-900">
            Ingredientes
          </h2>
          <ul className="flex flex-col gap-2">
            {receta.ingredientes.map((ingrediente, i) => (
              <li
                key={i}
                className="flex items-start gap-3 rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-700"
              >
                <span className="mt-0.5 h-4 w-4 shrink-0 rounded border border-orange-400" />
                {ingrediente}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="mb-5 font-serif text-2xl font-semibold text-stone-900">
            Preparación
          </h2>
          <ol className="flex flex-col gap-5">
            {receta.pasos.map((paso, i) => (
              <li key={i} className="flex gap-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-orange-600 text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <p className="pt-1 leading-relaxed text-stone-700">{paso}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {relacionadas.length > 0 && (
        <section>
          <h2 className="mb-7 font-serif text-2xl font-semibold text-stone-900">
            También te puede gustar
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relacionadas.map((otra) => (
              <RecipeCard key={otra.id} receta={otra} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white px-2 py-3">
      <dt className="text-[0.65rem] uppercase tracking-wide text-stone-400">
        {label}
      </dt>
      <dd className="mt-1 font-serif text-base font-semibold text-stone-800">
        {value}
      </dd>
    </div>
  );
}
