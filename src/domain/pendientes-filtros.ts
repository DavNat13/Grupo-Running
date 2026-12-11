// Filtros de la lista de pendientes. Viven en la URL para que se puedan compartir y recargar.
import type { Carrera, OrigenCarrera, TipoCosto } from "@/domain/carreras";

export type FiltrosPendientes = {
  origen: "todos" | OrigenCarrera;
  fuente: string;
  costo: "todos" | TipoCosto;
  mes: string;
  texto: string;
};

const ORIGENES = ["todos", "bot", "manual", "texto"] as const;
const COSTOS = ["todos", "gratis", "paga", "por_confirmar"] as const;
const PATRON_MES = /^\d{4}-\d{2}$/;

// Primer valor de un parámetro de la URL, o vacío.
function unico(valor: string | string[] | undefined): string {
  return (Array.isArray(valor) ? valor[0] : valor) ?? "";
}

// Convierte los parámetros de la URL en filtros válidos. Lo que no sea válido vuelve a "todos".
export function filtrosDesde(
  params: Record<string, string | string[] | undefined>,
): FiltrosPendientes {
  const origen = unico(params["origen"]);
  const costo = unico(params["costo"]);
  const fuente = unico(params["fuente"]).slice(0, 60);
  const mes = unico(params["mes"]);
  const texto = unico(params["q"]).trim().slice(0, 80);
  return {
    origen: (ORIGENES as readonly string[]).includes(origen)
      ? (origen as FiltrosPendientes["origen"])
      : "todos",
    costo: (COSTOS as readonly string[]).includes(costo)
      ? (costo as FiltrosPendientes["costo"])
      : "todos",
    fuente: fuente === "" ? "todas" : fuente,
    mes: PATRON_MES.test(mes) ? mes : "todos",
    texto,
  };
}

// Sin tildes, sin mayúsculas: "Ñuble" encuentra "nuble".
export function normalizarTexto(valor: string): string {
  return valor.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export function aplicarFiltros(
  carreras: Carrera[],
  filtros: FiltrosPendientes,
): Carrera[] {
  const texto = normalizarTexto(filtros.texto);
  return carreras.filter(
    (carrera) =>
      (filtros.origen === "todos" || carrera.origen === filtros.origen) &&
      (filtros.fuente === "todas" || carrera.fuente === filtros.fuente) &&
      (filtros.costo === "todos" || carrera.costo_tipo === filtros.costo) &&
      (filtros.mes === "todos" || carrera.fecha.startsWith(filtros.mes)) &&
      (texto === "" ||
        normalizarTexto(`${carrera.nombre} ${carrera.lugar}`).includes(texto)),
  );
}

// Fuentes y meses que aparecen en la lista, para llenar los selectores.
export function opcionesDe(carreras: Carrera[]): {
  fuentes: string[];
  meses: string[];
} {
  const fuentes = [...new Set(carreras.map((c) => c.fuente))].sort();
  const meses = [...new Set(carreras.map((c) => c.fecha.slice(0, 7)))].sort();
  return { fuentes, meses };
}

// Hay algún filtro distinto del estado inicial.
export function hayFiltrosActivos(filtros: FiltrosPendientes): boolean {
  return (
    filtros.origen !== "todos" ||
    filtros.fuente !== "todas" ||
    filtros.costo !== "todos" ||
    filtros.mes !== "todos" ||
    filtros.texto !== ""
  );
}
