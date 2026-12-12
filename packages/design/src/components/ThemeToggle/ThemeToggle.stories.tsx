import type { Meta, StoryObj } from "@storybook/react-vite";
import { ThemeToggle } from "./ThemeToggle.tsx";

const meta = {
  title: "Components/ThemeToggle",
  component: ThemeToggle,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Lets the viewer pick the system, light or dark theme. The choice is stored in localStorage and applied as data-theme on <html>; under System it follows the operating system. Use the compact form in a crowded header. Inline `inlineThemeScript()` in <head> so the stored theme applies before the first paint. In this Storybook the toolbar's theme switch also sets data-theme, so the two can disagree.",
      },
    },
  },
  args: { compact: false, storageKey: "virtrigaud-theme-storybook" },
} satisfies Meta<typeof ThemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Compact: Story = { args: { compact: true } };
