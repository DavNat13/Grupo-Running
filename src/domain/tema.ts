// Preferencia de tema: oscuro (predeterminado) o claro. Sin lógica de React ni de cookies.
export const NOMBRE_COOKIE_TEMA = "gr_tema";
export type Tema = "oscuro" | "claro";

// Solo se aceptan los dos valores conocidos; cualquier otro dato vuelve al oscuro.
export function temaDesde(valor: string | undefined): Tema {
  return valor === "claro" ? "claro" : "oscuro";
}

// Valor de data-theme que entiende la hoja de estilos.
export function atributoTema(tema: Tema): "dark" | "light" {
  return tema === "claro" ? "light" : "dark";
}
