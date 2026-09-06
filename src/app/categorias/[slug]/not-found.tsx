import Link from "next/link";

export default function CategoriaNotFound() {
  return (
    <div className="mx-auto max-w-md py-20 text-center">
      <p className="font-serif text-7xl font-semibold text-orange-600">404</p>
      <h1 className="mt-4 font-serif text-2xl font-semibold text-stone-900">
        Esta categoría no existe
      </h1>
      <p className="mt-2 text-stone-600">
        Revisa el listado de categorías disponibles.
      </p>
      <Link
        href="/categorias"
        className="mt-7 inline-block rounded-full bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700"
      >
        Ver categorías
      </Link>
    </div>
  );
}
