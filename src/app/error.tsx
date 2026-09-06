"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
      <h2 className="font-serif text-2xl font-semibold text-red-800">
        Algo salió mal
      </h2>
      <p className="mt-2 text-sm text-red-700">
        No pudimos cargar el contenido. Revisa tu conexión o la configuración de
        Supabase e inténtalo de nuevo.
      </p>
      {error?.message && (
        <p className="mt-3 break-words rounded-lg bg-red-100 p-2 text-xs text-red-600">
          {error.message}
        </p>
      )}
      <button
        onClick={reset}
        className="mt-6 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
      >
        Reintentar
      </button>
    </div>
  );
}
