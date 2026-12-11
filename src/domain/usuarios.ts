// Reglas puras de personas. No depende de React, de la base ni de cookies.

export type Persona = {
  usuario: string;
  nombre: string;
};

// Compara nombres de usuario sin distinguir mayúsculas ni espacios sobrantes.
export function normalizarUsuario(texto: string): string {
  return texto.trim().toLowerCase();
}

export function buscarPersona(
  personas: readonly Persona[],
  texto: string,
): Persona | null {
  const buscado = normalizarUsuario(texto);
  return (
    personas.find(
      (persona) => normalizarUsuario(persona.usuario) === buscado,
    ) ?? null
  );
}
