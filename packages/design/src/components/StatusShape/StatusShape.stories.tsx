import type { Meta, StoryObj } from "@storybook/react-vite";
import { tones } from "../../tokens/index.ts";
import { StatusShape } from "./StatusShape.tsx";

const meta = {
  title: "Components/StatusShape",
  component: StatusShape,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The status glyph, one shape per state: a filled disc for running, a half disc for work under way, a ring for stopped, a diamond for failed, a triangle for a warning, three dashes for unknown. The hexagon of the mark is the accent and is not a state. StatusBadge, Alert, Toast and StatTile draw it for you; use it directly only beside words of your own.",
      },
    },
  },
  args: { tone: "ready", size: 10, pulse: false },
  argTypes: { tone: { control: "select", options: tones } },
} satisfies Meta<typeof StatusShape>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Shapes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-8">
      {tones.map((t) => (
        <span key={t} className="grid justify-items-center gap-3 font-mono text-min text-sub">
          <StatusShape tone={t} size={24} />
          {t}
        </span>
      ))}
    </div>
  ),
};

/** The shapes carry the state on their own: this is the same row with no colour. */
export const WithoutColour: Story = {
  render: () => (
    <div className="flex flex-wrap gap-8 grayscale">
      {tones.map((t) => (
        <span key={t} className="grid justify-items-center gap-3 font-mono text-min text-sub">
          <StatusShape tone={t} size={24} />
          {t}
        </span>
      ))}
    </div>
  ),
};
