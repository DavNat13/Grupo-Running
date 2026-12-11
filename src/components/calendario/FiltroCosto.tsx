import Link from "next/link";

export type OpcionCosto = "todas" | "gratis" | "paga" | "por_confirmar";

const ETIQUETAS: Record<OpcionCosto, string> = {
  todas: "Todas",
  gratis: "Gratis",
  paga: "Paga",
  por_confirmar: "Por confirmar",
};

// Filtro por costo de la lista del mes. Mantiene el mes y el día elegidos en la URL.
export function FiltroCosto({
  actual,
  conteos,
  mes,
  dia,
}: {
  actual: OpcionCosto;
  conteos: Record<OpcionCosto, number>;
  mes: string;
  dia: string | null;
}) {
  return (
    <nav
      aria-label="Filtrar carreras por costo"
      className="flex flex-wrap gap-2"
    >
      {(Object.keys(ETIQUETAS) as OpcionCosto[]).map((opcion) => {
        const params = new URLSearchParams({ mes });
        if (dia) params.set("dia", dia);
        if (opcion !== "todas") params.set("costo", opcion);
        const activa = opcion === actual;

        return (
          <Link
            key={opcion}
            href={`/?${params.toString()}`}
            aria-current={activa ? "page" : undefined}
            className={`inline-flex min-h-11 items-center gap-2 rounded-control border-2 px-4 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-foco ${
              activa
                ? "border-tinta bg-tinta text-tinta-texto"
                : "border-texto text-texto hover:bg-acento"
            }`}
          >
            {ETIQUETAS[opcion]}
            <span
              className={`rounded-full px-2 text-xs ${activa ? "bg-acento text-acento-texto" : "bg-superficie-alt text-texto-suave"}`}
            >
              {conteos[opcion]}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
