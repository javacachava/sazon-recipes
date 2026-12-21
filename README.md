# Sazón · Recetario

Landing page de recetas de cocina casera construida con **Next.js 16 (App Router)** y **Supabase** como base de datos serverless. Los datos se leen desde Supabase en **Server Components** y las páginas de recetas y categorías se generan mediante **rutas dinámicas**.

> Recetario con rutas dinámicas del App Router y datos en Supabase (Server Components, RLS e ISR).

**Sitio en producción:** https://sazon-recetario.vercel.app

---

## Descripción del proyecto

Sazón es un recetario donde puedes:

- Ver **recetas destacadas**, categorías y las recetas más recientes en la portada.
- Explorar el catálogo completo en `/recetas` y **filtrar por dificultad** (`?dificultad=Fácil|Media|Difícil`).
- Entrar al detalle de cada receta en `/recetas/[slug]` (ingredientes, pasos, tiempo, porciones y recetas relacionadas).
- Navegar por categorías en `/categorias` y ver las recetas de cada una en `/categorias/[slug]`.

Todo el contenido proviene de dos tablas en Supabase (`categorias` y `recetas`) relacionadas por clave foránea, con **Row Level Security** activado y políticas de solo lectura pública.

---

## Stack tecnológico

| Área | Tecnología |
|------|------------|
| Framework | Next.js 16 · App Router · React 19 |
| Lenguaje | TypeScript |
| Estilos | Tailwind CSS 4 |
| Base de datos | Supabase (PostgreSQL serverless) |
| Cliente DB | `@supabase/supabase-js` (solo lectura, clave publishable/anon) |
| Despliegue | Vercel |

### Decisiones de arquitectura

- **Server Components por defecto.** Las lecturas a Supabase ocurren en el servidor (`src/lib/supabase/queries.ts`), nunca en el navegador. Los únicos Client Components son `SmartImage` (fallback de imágenes) y `error.tsx`.
- **ISR.** Cada página declara `export const revalidate = 300`: se renderiza bajo demanda la primera vez y se cachea 5 minutos. Un slug inexistente ejecuta `notFound()` y muestra la página "no encontrado" (con `noindex`).
- **Estados de carga y error.** Hay archivos `loading.tsx` (skeletons), `error.tsx` y `not-found.tsx` siguiendo las convenciones del App Router.

---

## Estructura del proyecto

```
src/
  app/
    layout.tsx                 Layout raíz (navbar, footer, fuente, metadata)
    page.tsx                   Portada (destacadas + categorías + recientes)
    loading.tsx  error.tsx  not-found.tsx
    recetas/
      page.tsx                 Listado + filtro por dificultad (searchParams)
      loading.tsx
      [slug]/                  Ruta dinámica 1
        page.tsx               Detalle de receta
        loading.tsx
        not-found.tsx
    categorias/
      page.tsx                 Listado de categorías + conteo
      [slug]/                  Ruta dinámica 2
        page.tsx               Recetas de una categoría
        loading.tsx
        not-found.tsx
  components/                   Navbar, Footer, RecipeCard, CategoryCard, ...
  lib/
    types.ts                   Tipos Categoria / Receta
    supabase/
      server.ts                Cliente Supabase (solo servidor)
      queries.ts               Funciones de lectura (getRecetas, getCategoriaBySlug, ...)

supabase/
  schema.sql                   Esquema + políticas RLS + 6 categorías y 13 recetas
```

---

## Instalación local

### Requisitos

- Node.js **20.9 o superior** (o Bun 1.1+)
- Una cuenta gratuita de [Supabase](https://supabase.com)

### 1. Clonar e instalar dependencias

```bash
git clone https://github.com/javacachava/sazon-recipes.git
cd sazon-recipes

npm install      # o: pnpm install / bun install
```

### 2. Crear el proyecto en Supabase y cargar los datos

1. Crea un proyecto nuevo en <https://supabase.com/dashboard>.
2. Abre **SQL Editor** y crea una consulta nueva.
3. Pega el contenido de [`supabase/schema.sql`](supabase/schema.sql) y pulsa **Run**.
   Esto crea las tablas `categorias` y `recetas`, activa **RLS**, añade las políticas de lectura pública e inserta los datos de ejemplo (6 categorías y 13 recetas).

### 3. Configurar las variables de entorno

Copia el archivo de ejemplo y complétalo:

```bash
cp .env.local.example .env.local
```

```env
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://TU-PROYECTO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...   # clave publishable / anon public
```

> Los valores están en **Supabase Dashboard**, sección **Project Settings**, apartado **API** / **API Keys**.
> La clave publishable/anon es pública por diseño: el acceso está limitado por las políticas RLS, que solo permiten `SELECT`.

### 4. Ejecutar en desarrollo

```bash
npm run dev
```

Abre <http://localhost:3000>.

### Scripts disponibles

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run start` | Sirve el build de producción |
| `npm run lint` | ESLint (`eslint-config-next`) |

---

## Variables de entorno

| Variable | Obligatoria | Descripción |
|----------|:-----------:|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Sí | URL del proyecto Supabase (`https://xxxx.supabase.co`). |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Sí | Clave publishable / anon public. Segura para el cliente; protegida por RLS. |
| `NEXT_PUBLIC_SITE_URL` | No | URL pública del sitio para metadatos. En Vercel se detecta sola. |

Si faltan las dos primeras, la app no se rompe: muestra un aviso y estados vacíos.

> **Nunca** subas `.env.local` ni la `service_role key` al repositorio. `.gitignore` ya excluye los archivos `.env*.local`.

---

## Despliegue en Vercel

1. Sube el repositorio a GitHub.
2. En <https://vercel.com/new>, importa el repositorio.
3. En **Environment Variables**, añade `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` con los valores de tu proyecto Supabase.
4. Pulsa **Deploy**. Vercel detecta Next.js automáticamente; `vercel.json` fija `npm install` como comando de instalación.

---

## Características técnicas

| Característica | Dónde |
|-----------|-------|
| Next.js 16+ con App Router | Todo `src/app/` |
| Supabase como backend serverless | `src/lib/supabase/*`, `supabase/schema.sql` |
| 2 o más rutas dinámicas | `/recetas/[slug]` y `/categorias/[slug]` |
| Lectura de datos en Server Components | `src/lib/supabase/queries.ts` (usado por páginas `async`) |
| Tabla poblada con 5+ registros | `recetas` (13) + `categorias` (6) |
| Políticas RLS | `supabase/schema.sql` (RLS + `for select to anon, authenticated`) |
| Loading states y manejo de errores | `loading.tsx`, `error.tsx`, `not-found.tsx` |
| Variables de entorno | `.env.local.example`, `src/lib/supabase/server.ts` |
| Diseño responsive | Tailwind (`grid` adaptable, layout fluido) |

---

## Licencia

Proyecto educativo sin fines de lucro. Imágenes de [Unsplash](https://unsplash.com).
