import type { StorybookConfig } from "@storybook/react-vite";
import tailwindcss from "@tailwindcss/vite";
import remarkGfm from "remark-gfm";

const config: StorybookConfig = {
  stories: ["../src/docs/**/*.mdx", "../src/**/*.stories.@(ts|tsx)"],
  addons: [
    // GFM is not bundled; the Foundations pages use pipe tables.
    {
      name: "@storybook/addon-docs",
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } },
    },
    "@storybook/addon-a11y",
    "@storybook/addon-themes",
  ],
  // Storybook 11 sorts the sidebar from here; parameters.options.storySort in preview is ignored.
  storySorts: [
    {
      order: [
        "Introduction",
        "Getting started",
        "Foundations",
        [
          "Brand",
          "Color",
          "Typography",
          "Spacing & layout",
          "Radius, elevation & motion",
          "Theming",
          "Icons",
          "Naming",
        ],
        "Components",
        "Patterns",
        "Pages",
        "Adoption",
        "Changelog",
      ],
    },
  ],
  framework: { name: "@storybook/react-vite", options: {} },
  // Served at /logos/… and /fonts/…: the manager's brand image and preview-head's fonts.css.
  staticDirs: ["../src/assets"],
  core: { disableTelemetry: true },
  viteFinal: async (viteConfig) => {
    viteConfig.plugins = [...(viteConfig.plugins ?? []), tailwindcss()];
    return viteConfig;
  },
};

export default config;
