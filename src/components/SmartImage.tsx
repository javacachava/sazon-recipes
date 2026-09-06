"use client";

import { useState } from "react";

type SmartImageProps = {
  src: string | null;
  alt: string;
  emoji?: string | null;
  className?: string;
};

/**
 * Imagen con degradado + emoji de respaldo.
 * Si la URL falla (404, sin conexión...), se muestra el respaldo
 * en lugar de un hueco roto, para no afectar el diseño.
 */
export function SmartImage({ src, alt, emoji, className = "" }: SmartImageProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;

  return (
    <div
      className={`relative isolate overflow-hidden bg-linear-to-br from-amber-100 via-orange-100 to-rose-100 ${className}`}
    >
      <span className="pointer-events-none absolute inset-0 z-0 flex select-none items-center justify-center text-6xl opacity-50">
        {emoji ?? "🍽️"}
      </span>

      {showImage && (
        // Se usa <img> intencionalmente: permite el fallback con onError
        // sin configurar dominios remotos para next/image.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src as string}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="relative z-10 h-full w-full object-cover"
        />
      )}
    </div>
  );
}
