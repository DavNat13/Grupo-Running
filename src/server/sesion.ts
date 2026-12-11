import "server-only";
import { SignJWT, jwtVerify } from "jose";

// Sesión firmada por la propia aplicación (HS256). El secreto vive solo en el servidor.
export const NOMBRE_COOKIE = "gr_sesion";
const DURACION_SEGUNDOS = 60 * 60 * 24 * 30;

function claveDeFirma(): Uint8Array {
  const secreto = process.env.SESSION_SECRET ?? "";
  if (secreto.length < 32) {
    throw new Error(
      "SESSION_SECRET no está definida o tiene menos de 32 caracteres.",
    );
  }
  return new TextEncoder().encode(secreto);
}

export async function crearTokenSesion(usuario: string): Promise<string> {
  return new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(usuario)
    .setIssuedAt()
    .setExpirationTime(`${DURACION_SEGUNDOS}s`)
    .sign(claveDeFirma());
}

// Devuelve el usuario de la sesión, o null si el token falta, está vencido o fue alterado.
export async function leerUsuarioDeToken(
  token: string | undefined,
): Promise<string | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, claveDeFirma(), {
      algorithms: ["HS256"],
    });
    return typeof payload.sub === "string" ? payload.sub : null;
  } catch {
    return null;
  }
}

export const OPCIONES_COOKIE = {
  httpOnly: true,
  sameSite: "lax" as const,
  path: "/",
  maxAge: DURACION_SEGUNDOS,
  get secure(): boolean {
    return process.env.NODE_ENV === "production";
  },
};
