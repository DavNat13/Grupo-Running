// Mensaje de error sin valores secretos: cada secreto conocido se reemplaza por ***.
export function redactar(error: unknown, secretos: readonly string[]): string {
  const mensaje =
    error instanceof Error ? `${error.name}: ${error.message}` : String(error);
  return secretos
    .filter((valor) => valor.length > 0)
    .reduce((texto, secreto) => texto.split(secreto).join("***"), mensaje);
}
