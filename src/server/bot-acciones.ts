"use server";

import "server-only";
import { redirect } from "next/navigation";
import { estadoBot } from "@/server/bot-estado";
import { exigirSesion } from "@/server/proteccion";

// Repositorio y workflow del bot. El token vive solo en las variables de entorno del servidor.
const REPOSITORIO = "DavNat13/Grupo-Running";
const WORKFLOW = "bot.yml";

// Pide a GitHub que ejecute el bot ahora. No recibe datos del formulario.
export async function actualizarBot(): Promise<void> {
  await exigirSesion();
  const token = process.env.GITHUB_DISPATCH_TOKEN ?? "";
  if (token === "") redirect("/pendientes?bot=sin-configurar");

  const estado = await estadoBot();
  if (!estado.puedeActualizar) redirect("/pendientes?bot=espera");

  const respuesta = await fetch(
    `https://api.github.com/repos/${REPOSITORIO}/actions/workflows/${WORKFLOW}/dispatches`,
    {
      method: "POST",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ref: "main" }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    },
  ).catch(() => null);

  redirect(
    respuesta?.status === 204 ? "/pendientes?bot=ok" : "/pendientes?bot=error",
  );
}
