// Reglas de los votos. Cada persona tiene como máximo un voto por carrera.

export type VotoTexto = "voy" | "no_voy" | "tal_vez";

export const ETIQUETA_VOTO: Record<VotoTexto, string> = {
  voy: "Voy",
  no_voy: "No voy",
  tal_vez: "Tal vez",
};

export const ETIQUETA_SIN_VOTO = "Sin votar";

// Inicial para el avatar. Se usa la primera letra del nombre visible.
export function inicial(nombre: string): string {
  return nombre.trim().charAt(0).toUpperCase();
}
