export type Dificultad = "Fácil" | "Media" | "Difícil";

export type Categoria = {
  id: string;
  slug: string;
  nombre: string;
  descripcion: string | null;
  emoji: string | null;
  created_at: string;
};

export type Receta = {
  id: string;
  slug: string;
  titulo: string;
  descripcion: string;
  ingredientes: string[];
  pasos: string[];
  tiempo_minutos: number;
  porciones: number;
  dificultad: Dificultad;
  imagen_url: string | null;
  destacada: boolean;
  categoria_id: string | null;
  created_at: string;
};

/** Receta con su categoría embebida (join de PostgREST). */
export type RecetaConCategoria = Receta & {
  categoria: Categoria | null;
};
