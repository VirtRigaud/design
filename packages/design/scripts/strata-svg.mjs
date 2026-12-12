// Prints a StrataField as a standalone <svg> for a page with no build step:
//   node scripts/strata-svg.mjs '{"width":900,"height":640,"size":150,"fade":"right","seed":4}'
// The fills are theme tokens, so the pasted SVG follows data-theme. Run `npm run build` first.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { StrataField } from "../dist/index.js";

const svg = renderToStaticMarkup(createElement(StrataField, JSON.parse(process.argv[2] ?? "{}")));
console.log(
  svg
    .replace(
      /<polygon points="([^"]+)" class="fill-([a-z-]+)"\s*(?:\/>|><\/polygon>)/g,
      (_, p, t) => `<path d="M${p.trim().replace(/\s+/g, "L")}z" fill="var(--${t})"/>`,
    )
    .replace(/ data-[a-z]+="[^"]*"/g, "")
    .replace(/ class="[^"]*"/g, ""),
);
