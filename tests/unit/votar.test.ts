import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

const mocks = vi.hoisted(() => ({
  exigirSesion: vi.fn(),
  carreraAprobadaPorId: vi.fn(),
  votoDePersona: vi.fn(),
  escribirVoto: vi.fn(),
}));

vi.mock("../../src/server/proteccion", () => ({
  exigirSesion: mocks.exigirSesion,
}));
vi.mock("../../src/server/carreras", () => ({
  carreraAprobadaPorId: mocks.carreraAprobadaPorId,
}));
vi.mock("../../src/server/votos", () => ({
  votoDePersona: mocks.votoDePersona,
  escribirVoto: mocks.escribirVoto,
}));

const { exigirSesion, carreraAprobadaPorId, votoDePersona, escribirVoto } =
  mocks;

import { votar } from "../../src/server/votar";

const CARRERA_ID = "11111111-2222-4333-8444-555555555555";

function formulario(campos: Record<string, string>): FormData {
  const datos = new FormData();
  for (const [clave, valor] of Object.entries(campos)) datos.set(clave, valor);
  return datos;
}

describe("acción de voto", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    exigirSesion.mockResolvedValue({ usuario: "Jose31", nombre: "José" });
    carreraAprobadaPorId.mockResolvedValue({ id: CARRERA_ID });
    votoDePersona.mockResolvedValue(null);
  });

  it("guarda el voto con la persona de la sesión, no con la del formulario", async () => {
    await votar(
      formulario({ carreraId: CARRERA_ID, voto: "voy", usuario: "David77" }),
    );
    expect(escribirVoto).toHaveBeenCalledWith(CARRERA_ID, "Jose31", "voy");
  });

  it("no escribe nada si el voto no es una opción válida", async () => {
    await votar(formulario({ carreraId: CARRERA_ID, voto: "borrar_todo" }));
    expect(escribirVoto).not.toHaveBeenCalled();
  });

  it("no escribe nada si el id de carrera no tiene formato de uuid", async () => {
    await votar(
      formulario({ carreraId: "'; DROP TABLE votos; --", voto: "voy" }),
    );
    expect(carreraAprobadaPorId).not.toHaveBeenCalled();
    expect(escribirVoto).not.toHaveBeenCalled();
  });

  it("no escribe nada en una carrera que no está aprobada", async () => {
    carreraAprobadaPorId.mockResolvedValue(null);
    await votar(formulario({ carreraId: CARRERA_ID, voto: "voy" }));
    expect(escribirVoto).not.toHaveBeenCalled();
  });

  it("quita el voto si la persona repite la misma opción", async () => {
    votoDePersona.mockResolvedValue("voy");
    await votar(formulario({ carreraId: CARRERA_ID, voto: "voy" }));
    expect(escribirVoto).toHaveBeenCalledWith(CARRERA_ID, "Jose31", null);
  });

  it("cambia el voto si la persona elige otra opción", async () => {
    votoDePersona.mockResolvedValue("voy");
    await votar(formulario({ carreraId: CARRERA_ID, voto: "tal_vez" }));
    expect(escribirVoto).toHaveBeenCalledWith(CARRERA_ID, "Jose31", "tal_vez");
  });
});
