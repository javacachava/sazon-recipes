import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-[var(--background)]/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link
          href="/"
          className="font-serif text-xl font-semibold tracking-tight text-stone-900"
        >
          Sazón<span className="text-orange-600">.</span>
        </Link>

        <div className="flex items-center gap-1 text-sm font-medium text-stone-600">
          <Link
            href="/recetas"
            className="rounded-full px-3 py-2 transition hover:bg-stone-100 hover:text-stone-900"
          >
            Recetas
          </Link>
          <Link
            href="/categorias"
            className="rounded-full px-3 py-2 transition hover:bg-stone-100 hover:text-stone-900"
          >
            Categorías
          </Link>
        </div>
      </nav>
    </header>
  );
}
