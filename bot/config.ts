// Variables que el bot necesita. Solo se informa su nombre, nunca su valor.
export const VARIABLES_REQUERIDAS = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "SUPABASE_SECRET_KEY",
] as const;

export function variablesFaltantes(
  entorno: Readonly<Record<string, string | undefined>>,
): string[] {
  return VARIABLES_REQUERIDAS.filter(
    (nombre) => (entorno[nombre] ?? "").trim() === "",
  );
}
