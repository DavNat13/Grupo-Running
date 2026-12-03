import { expect, test } from "@playwright/test";

test("la página raíz responde", async ({ page }) => {
  const respuesta = await page.goto("/");

  expect(respuesta?.status()).toBe(200);
  await expect(page).toHaveTitle("Grupo Running");
});
