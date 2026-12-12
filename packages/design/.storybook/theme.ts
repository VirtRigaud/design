import { create } from "storybook/theming";
import tokens from "../src/tokens/resolved.json" with { type: "json" };

// The Storybook chrome in the system's own colours: the light theme's canvas,
// surface, hairline and inks, and forest green as the accent.
const light = tokens.themes.light;
const shared = {
  brandTitle: "VirtRigaud design system",
  brandUrl: "https://virtrigaud.github.io/design/",
  brandTarget: "_self" as const,
  brandImage: "./logos/virtrigaud-inline-light.svg",
  fontBase: tokens.font.family.sans,
  fontCode: tokens.font.family.mono,
  colorPrimary: light.accent,
  colorSecondary: light["accent-line"],
  appBorderRadius: 6,
  inputBorderRadius: 6,
};

export const managerTheme = create({
  base: "light",
  ...shared,
  appBg: light.bg,
  appContentBg: light.surface,
  appPreviewBg: light.surface,
  appBorderColor: light.line,
  textColor: light.ink,
  textMutedColor: light.muted,
  barTextColor: light.muted,
  barSelectedColor: light["accent-line"],
  barHoverColor: light.link,
  barBg: light.surface,
  inputBg: light.surface,
  inputBorder: light["line-strong"],
  inputTextColor: light.ink,
});

export const docsTheme = create({ base: "light", ...shared });
