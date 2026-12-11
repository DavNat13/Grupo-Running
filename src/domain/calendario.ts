// Reglas puras del calendario. Sin React, base de datos ni zona horaria local: todo en UTC.

export type Mes = { anio: number; mes: number };
export type Celda = { fecha: string | null; dia: number | null };

const PATRON_MES = /^\d{4}-(0[1-9]|1[0-2])$/;
const PATRON_FECHA = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

export function mesDesdeTexto(texto: string | undefined, hoy: Date): Mes {
  if (texto && PATRON_MES.test(texto)) {
    const [anio, mes] = texto.split("-").map(Number);
    return {
      anio: anio ?? hoy.getUTCFullYear(),
      mes: mes ?? hoy.getUTCMonth() + 1,
    };
  }
  return { anio: hoy.getUTCFullYear(), mes: hoy.getUTCMonth() + 1 };
}

export function textoMes(mes: Mes): string {
  return `${mes.anio}-${String(mes.mes).padStart(2, "0")}`;
}

export function mesVecino(mes: Mes, delta: number): Mes {
  const indice = mes.anio * 12 + (mes.mes - 1) + delta;
  return { anio: Math.floor(indice / 12), mes: (indice % 12) + 1 };
}

// Fecha válida en formato AAAA-MM-DD. Descarta fechas inexistentes como 2027-02-30.
export function esFechaValida(texto: string | undefined): texto is string {
  if (!texto || !PATRON_FECHA.test(texto)) return false;
  const [anio, mes, dia] = texto.split("-").map(Number);
  const fecha = new Date(Date.UTC(anio ?? 0, (mes ?? 1) - 1, dia ?? 1));
  return fecha.getUTCDate() === dia;
}

// Rejilla del mes con la semana empezando en lunes. Los huecos llevan fecha nula.
export function celdasDelMes(mes: Mes): Celda[] {
  const primerDia = new Date(Date.UTC(mes.anio, mes.mes - 1, 1));
  const diasDelMes = new Date(Date.UTC(mes.anio, mes.mes, 0)).getUTCDate();
  const huecosIniciales = (primerDia.getUTCDay() + 6) % 7;

  const celdas: Celda[] = Array.from({ length: huecosIniciales }, () => ({
    fecha: null,
    dia: null,
  }));
  for (let dia = 1; dia <= diasDelMes; dia++) {
    const fecha = `${textoMes(mes)}-${String(dia).padStart(2, "0")}`;
    celdas.push({ fecha, dia });
  }
  while (celdas.length % 7 !== 0) {
    celdas.push({ fecha: null, dia: null });
  }
  return celdas;
}
