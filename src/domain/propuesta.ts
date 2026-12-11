import { costoPermitido, type PropuestaCarrera } from "@/schemas/propuesta";

// Convierte la propuesta del modelo en valores de formulario. Costo solo gratis, paga o por confirmar; lo demás queda vacío.
export function valoresDesde(
  propuesta: PropuestaCarrera,
): Record<string, string> {
  return {
    nombre: propuesta.nombre,
    edicion: propuesta.edicion,
    distancia: propuesta.distancia,
    fecha: propuesta.fecha,
    hora: propuesta.hora,
    lugar: propuesta.lugar,
    costo_tipo: costoPermitido(propuesta.costo_tipo),
    monto: propuesta.monto,
    link: propuesta.link,
    fuente: propuesta.fuente,
    notas: propuesta.notas,
  };
}
