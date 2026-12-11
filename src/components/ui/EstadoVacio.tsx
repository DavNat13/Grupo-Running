import type { ReactNode } from "react";

// Mensaje cuando no hay datos: explica qué pasa y, si aplica, qué hacer después.
export function EstadoVacio({
  titulo,
  children,
}: {
  titulo: string;
  children?: ReactNode;
}) {
  return (
    <div className="rounded-bloque border border-dashed border-borde bg-superficie p-6 text-center">
      <p className="font-semibold text-texto">{titulo}</p>
      {children ? (
        <div className="mt-2 text-sm text-texto-suave">{children}</div>
      ) : null}
    </div>
  );
}
