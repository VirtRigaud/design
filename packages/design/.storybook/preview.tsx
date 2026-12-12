import type { Decorator, Preview } from "@storybook/react-vite";
import { DecoratorHelpers } from "@storybook/addon-themes";
import { addons } from "storybook/preview-api";
import { GLOBALS_UPDATED } from "storybook/internal/core-events";
import { setMotionScale } from "../src/lib/motion.ts";
import { applyTheme } from "../src/lib/theme.ts";
import { docsTheme } from "./theme.ts";
import "./preview.css";

// The Theme toolbar sets data-theme on the preview <html>, which tokens.css
// reads. It is set while the story renders, before React commits, and
// preview-head.html sets it before the bundle loads; docs-only pages run no
// decorator, so the globals channel applies it for them. The Motion toolbar
// sets --duration-scale, which every duration token is multiplied by.
DecoratorHelpers.initializeThemeState(["light", "dark"], "light");

const motionScales: Record<string, number> = { "0.25": 0.25, "0.5": 0.5, "1": 1, "2": 2, off: 0 };
const setTheme = (v: unknown) => applyTheme(v === "dark" ? "dark" : "light");
const setMotion = (v: unknown) => setMotionScale(motionScales[String(v)] ?? 1);

addons.getChannel().on(GLOBALS_UPDATED, ({ globals }: { globals: Record<string, unknown> }) => {
  setTheme(globals.theme);
  setMotion(globals.motion);
});

const withThemeAndMotion: Decorator = (Story, context) => {
  setTheme(DecoratorHelpers.pluckThemeFromContext(context));
  setMotion(context.globals.motion);
  return Story();
};

const preview: Preview = {
  globalTypes: {
    motion: {
      description: "How fast the motion tokens run (--duration-scale)",
      toolbar: {
        title: "Motion",
        icon: "time",
        items: [
          { value: "0.25", title: "0.25x" },
          { value: "0.5", title: "0.5x" },
          { value: "1", title: "1x" },
          { value: "2", title: "2x" },
          { value: "off", title: "Off" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { motion: "1" },
  parameters: {
    layout: "padded",
    backgrounds: { disable: true },
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    docs: { theme: docsTheme, toc: true },
    a11y: { test: "error" },
  },
  decorators: [withThemeAndMotion],
  tags: ["autodocs"],
};

export default preview;
