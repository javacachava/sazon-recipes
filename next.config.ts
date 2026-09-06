import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Las imágenes de recetas se sirven como <img> normales con fallback,
  // así que no se necesita configuración de dominios remotos.
  experimental: {},
};

export default nextConfig;
