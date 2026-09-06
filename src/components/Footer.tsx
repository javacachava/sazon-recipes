export function Footer() {
  return (
    <footer className="mt-24 border-t border-stone-200 py-10 text-center text-sm text-stone-500">
      <p className="font-serif text-base font-semibold text-stone-700">
        Sazón · Recetario
      </p>
      <p className="mt-1">
        Proyecto educativo — Next.js 16 (App Router) + Supabase.
      </p>
      <p className="mt-1">
        © {new Date().getFullYear()} · Hecho con 🧡 para Kodigo.
      </p>
    </footer>
  );
}
