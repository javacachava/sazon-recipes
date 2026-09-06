import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** `true` cuando ambas variables de entorno de Supabase están presentes. */
export const isSupabaseConfigured = Boolean(url && anonKey);

/**
 * Cliente de Supabase para usarse EXCLUSIVAMENTE en el servidor
 * (Server Components, Route Handlers, generateStaticParams...).
 *
 * Sólo realiza operaciones de lectura con la clave pública `anon`,
 * cuyo alcance está limitado por las políticas RLS de la base de datos.
 *
 * Devuelve `null` si las variables de entorno no están configuradas,
 * para que la app pueda renderizar un estado vacío en lugar de romperse.
 */
export function getSupabaseServerClient(): SupabaseClient | null {
  if (!url || !anonKey) return null;

  return createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
