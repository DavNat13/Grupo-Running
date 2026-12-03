import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import PaginaInicio from "../../src/app/page";

describe("página raíz", () => {
  it("muestra un texto neutro", () => {
    const html = renderToStaticMarkup(PaginaInicio());

    expect(html).toContain("Grupo Running");
  });
});
