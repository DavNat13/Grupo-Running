import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variante = "primario" | "secundario" | "fantasma" | "peligro";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variante?: Variante;
  children: ReactNode;
};

// Estilos según tokens de src/styles/tokens.css. Área táctil mínima de 44 px.
const CLASES: Record<Variante, string> = {
  primario:
    "bg-primario text-primario-texto border-primario hover:bg-primario-fuerte hover:border-primario-fuerte",
  secundario:
    "bg-superficie text-texto border-borde hover:bg-superficie-alt hover:border-borde-fuerte",
  fantasma:
    "bg-transparent text-texto border-transparent hover:bg-superficie-alt",
  peligro:
    "bg-superficie text-peligro border-borde hover:bg-superficie-alt hover:border-peligro",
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
      className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-control border px-4 text-sm font-semibold transition-[background-color,border-color,transform] duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-foco disabled:cursor-not-allowed disabled:opacity-60 ${CLASES[variante]} ${className}`}
    >
      {children}
    </button>
  );
}
