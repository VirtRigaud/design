import type { Meta, StoryObj } from "@storybook/react-vite";
import { Logo } from "./Logo.tsx";

const meta = {
  title: "Components/Logo",
  component: Logo,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          'The VirtRigaud logo: horizontal or stacked, inline for headers and sidebars, the icon alone, or a simplified icon for small sizes, in five colourways. color="auto" follows the theme. Never redraw it or recolour single parts; keep a quarter of the mark\'s height clear on every side, and use icon-small below 32px.',
      },
    },
  },
  args: { lockup: "horizontal", color: "auto", className: "h-12 w-auto" },
  argTypes: {
    lockup: { control: "inline-radio", options: ["inline", "icon", "icon-small", "horizontal", "stacked"] },
    color: { control: "inline-radio", options: ["auto", "light", "dark", "reversed", "white", "black"] },
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Lockups: Story = {
  render: () => (
    <div className="flex flex-wrap items-end gap-10">
      <Logo lockup="icon" className="h-20 w-auto" />
      <Logo lockup="horizontal" className="h-16 w-auto" />
      <Logo lockup="stacked" className="h-32 w-auto" />
      <Logo lockup="inline" className="h-8 w-auto" />
    </div>
  ),
};

/** Below 32px the facets turn to noise; icon-small has fewer, heavier shapes. */
export const SmallSizes: Story = {
  render: () => (
    <div className="flex items-end gap-6">
      <Logo lockup="icon-small" className="h-8 w-auto" />
      <Logo lockup="icon-small" className="h-6 w-auto" />
      <Logo lockup="icon-small" className="h-4 w-auto" />
    </div>
  ),
};

export const Grounds: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <div className="rounded-base bg-forest-deep p-8">
        <Logo color="dark" className="h-12 w-auto" />
      </div>
      <div className="rounded-base bg-forest p-8">
        <Logo color="reversed" className="h-12 w-auto" />
      </div>
      <div className="rounded-base bg-birch p-8">
        <Logo color="black" className="h-12 w-auto" />
      </div>
    </div>
  ),
};
