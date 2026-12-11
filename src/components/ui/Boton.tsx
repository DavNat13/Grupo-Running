import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variante = "primario" | "secundario" | "fantasma" | "peligro";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variante?: Variante;
  children: ReactNode;
};

// Estilos según tokens de src/styles/tokens.css. Área táctil mínima de 44 px.
const CLASES: Record<Variante, string> = {
  primario: "bg-primario text-primario-texto border-primario",
  secundario: "bg-superficie text-texto border-borde",
  fantasma: "bg-transparent text-primario border-transparent",
  peligro: "bg-superficie text-peligro border-borde",
};

export function Boton({
  variante = "secundario",
  className = "",
  children,
  ...resto
}: Props) {
  return (
    <button
      type="button"
      {...resto}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-control border px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-foco disabled:opacity-60 ${CLASES[variante]} ${className}`}
    >
      {children}
    </button>
  );
}
