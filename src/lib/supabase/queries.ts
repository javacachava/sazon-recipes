import "server-only";
import { getSupabaseServerClient } from "./server";
import type { Categoria, Dificultad, RecetaConCategoria } from "@/lib/types";

const RECETA_SELECT = "*, categoria:categorias(*)";

type GetRecetasOptions = {
  destacadas?: boolean;
  categoriaId?: string;
  dificultad?: Dificultad;
  limit?: number;
};

/** Lista de categorías, ordenadas alfabéticamente. */
export async function getCategorias(): Promise<Categoria[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("categorias")
    .select("*")
    .order("nombre", { ascending: true });

  if (error) throw new Error(`Error al cargar categorías: ${error.message}`);
  return (data as Categoria[]) ?? [];
}

/** Una categoría por su slug, o `null` si no existe. */
export async function getCategoriaBySlug(slug: string): Promise<Categoria | null> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("categorias")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw new Error(`Error al cargar la categoría "${slug}": ${error.message}`);
  return (data as Categoria | null) ?? null;
}

/** Recetas (con su categoría embebida), con filtros opcionales. */
export async function getRecetas(
  options: GetRecetasOptions = {},
): Promise<RecetaConCategoria[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return [];

  let query = supabase
    .from("recetas")
    .select(RECETA_SELECT)
    .order("created_at", { ascending: false });

  if (options.destacadas) query = query.eq("destacada", true);
  if (options.categoriaId) query = query.eq("categoria_id", options.categoriaId);
  if (options.dificultad) query = query.eq("dificultad", options.dificultad);
  if (options.limit) query = query.limit(options.limit);

  const { data, error } = await query;

  if (error) throw new Error(`Error al cargar recetas: ${error.message}`);
  return (data as RecetaConCategoria[]) ?? [];
}

/** Una receta por su slug (con categoría embebida), o `null` si no existe. */
export async function getRecetaBySlug(slug: string): Promise<RecetaConCategoria | null> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("recetas")
    .select(RECETA_SELECT)
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw new Error(`Error al cargar la receta "${slug}": ${error.message}`);
  return (data as RecetaConCategoria | null) ?? null;
}
