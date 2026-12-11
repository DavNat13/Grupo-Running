import { redirect } from "next/navigation";
import { sesionActual } from "@/server/proteccion";
import { LoginForm } from "./LoginForm";

export default async function PaginaLogin() {
  if ((await sesionActual()) !== null) redirect("/");

  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center gap-6 px-4 py-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-xl font-bold text-texto">Acceso del grupo</h1>
        <p className="text-sm text-texto-suave">
          Escribe tu nombre de usuario para entrar. La sesión queda guardada en
          este navegador.
        </p>
      </header>
      <LoginForm />
    </main>
  );
}
