import { expect, test } from "@playwright/test";

test("la página raíz sin sesión lleva al acceso", async ({ page }) => {
  const respuesta = await page.goto("/");

  expect(respuesta?.status()).toBe(200);
  await expect(page).toHaveURL(/\/login$/);
  await expect(page).toHaveTitle("Grupo Running");
});
