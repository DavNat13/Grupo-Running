import { expect, test } from "@playwright/test";

// Encabezados de seguridad de docs/10-infraestructura-seguridad.md, comprobados en la respuesta real.
test("la página de acceso envía los encabezados de seguridad", async ({
  request,
}) => {
  const respuesta = await request.get("/login");
  const encabezados = respuesta.headers();

  expect(encabezados["x-content-type-options"]).toBe("nosniff");
  expect(encabezados["x-frame-options"]).toBe("DENY");
  expect(encabezados["referrer-policy"]).toBe(
    "strict-origin-when-cross-origin",
  );
  expect(encabezados["content-security-policy"]).toContain(
    "frame-ancestors 'none'",
  );
  expect(encabezados["content-security-policy"]).toContain("object-src 'none'");
  expect(encabezados["x-powered-by"]).toBeUndefined();
});

test("la página de acceso no se desborda en 360 px", async ({ page }) => {
  await page.goto("/login");
  const anchoPagina = await page.evaluate(
    () => document.documentElement.scrollWidth,
  );
  const anchoVentana = await page.evaluate(
    () => document.documentElement.clientWidth,
  );

  expect(anchoPagina).toBeLessThanOrEqual(anchoVentana);
});

test("el acceso rechaza un nombre de usuario que no es válido antes de consultar la base", async ({
  page,
}) => {
  await page.goto("/login");
  await page.getByLabel("Nombre de usuario").fill("ab");
  await page.getByRole("button", { name: "Entrar" }).click();

  await expect(page.locator("#error-acceso")).toContainText(
    "al menos 3 caracteres",
  );
});
