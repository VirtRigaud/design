// @vitest-environment node
import { renderToString } from "react-dom/server";
import * as DS from "../index.ts";

// Every component must render on a server: no window, document or storage at render time.
describe("server rendering", () => {
  it("renders the components without a DOM", () => {
    const html = renderToString(
      <div>
        <DS.Button>Create VM</DS.Button>
        <DS.StatusBadge state="Running" />
        <DS.Logo />
        <DS.StatusShape tone="error" />
        <DS.Strata />
        <DS.StrataField />
      </div>,
    );
    expect(html).toContain("Create VM");
    expect(html).toContain("Running");
  });
});
