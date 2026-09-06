import { isSupabaseConfigured } from "@/lib/supabase/server";

/**
 * Aviso visible sólo cuando faltan las variables de entorno de Supabase.
 * En producción (con las variables configuradas) no se renderiza nada.
 */
export function ConfigBanner() {
  if (isSupabaseConfigured) return null;

  return (
    <div className="border-b border-amber-300 bg-amber-100 px-4 py-2 text-center text-sm text-amber-900">
      ⚠️ Supabase no está configurado. Copia{" "}
      <code className="rounded bg-amber-200 px-1 font-mono text-[0.8em]">
        .env.local.example
      </code>{" "}
      a{" "}
      <code className="rounded bg-amber-200 px-1 font-mono text-[0.8em]">
        .env.local
      </code>{" "}
      y agrega tus credenciales.
    </div>
  );
}
