// Modelo y reglas de presentación de las carreras. Sin dependencias de React ni de la base.

export type EstadoCarrera = "pendiente" | "aprobada" | "rechazada";
export type OrigenCarrera = "manual" | "bot" | "texto";
export type TipoCosto = "gratis" | "paga" | "por_confirmar";

export type Carrera = {
  id: string;
  nombre: string;
  edicion: string | null;
  distancia: string;
  fecha: string;
  hora: string | null;
  lugar: string;
  costo_tipo: TipoCosto;
  monto: string | null;
  link: string | null;
  fuente: string;
  estado: EstadoCarrera;
  origen: OrigenCarrera;
  notas: string | null;
};

const FORMATO_LARGO = new Intl.DateTimeFormat("es-CL", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const FORMATO_CORTO = new Intl.DateTimeFormat("es-CL", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

// "2027-02-14" -> "domingo 14 de febrero de 2027"
export function fechaLarga(iso: string): string {
  const [anio, mes, dia] = iso.split("-").map(Number);
  return FORMATO_LARGO.format(
    new Date(Date.UTC(anio ?? 0, (mes ?? 1) - 1, dia ?? 1)),
  );
}

export function fechaCorta(iso: string): string {
  const [anio, mes, dia] = iso.split("-").map(Number);
  return FORMATO_CORTO.format(
    new Date(Date.UTC(anio ?? 0, (mes ?? 1) - 1, dia ?? 1)),
  );
}

// "2027-02-14" -> "feb". Abreviatura del mes sin punto, para la fecha de la tarjeta.
export function mesCorto(iso: string): string {
  const [anio, mes] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("es-CL", { month: "short", timeZone: "UTC" })
    .format(new Date(Date.UTC(anio ?? 0, (mes ?? 1) - 1, 1)))
    .replace(".", "");
}

// Hora de Postgres "07:00:00" -> "07:00". Sin hora, se indica que falta confirmarla.
export function textoHora(hora: string | null): string {
  return hora ? hora.slice(0, 5) : "Hora por confirmar";
}

export function textoCosto(
  carrera: Pick<Carrera, "costo_tipo" | "monto">,
): string {
  if (carrera.costo_tipo === "gratis") return "Gratis";
  if (carrera.costo_tipo === "por_confirmar") return "Costo por confirmar";
  return carrera.monto ? `Paga · ${carrera.monto}` : "Paga · Por confirmar";
}

// Solo enlaces http o https. Cualquier otro esquema se descarta por seguridad.
export function enlaceSeguro(url: string | null): string | null {
  return url !== null && /^https?:\/\//i.test(url) ? url : null;
}
