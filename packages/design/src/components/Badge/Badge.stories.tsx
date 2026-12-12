import type { Meta, StoryObj } from "@storybook/react-vite";
import { tones } from "../../tokens/index.ts";
import { Badge } from "./Badge.tsx";

const meta = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A small mono tag for counts and short labels: a provider type, a CPU count, a disk format, the number of VMs behind a filter. Neutral by default; a tone fills it (solid) or colours its text (outline). Use StatusBadge, not this, for the phase of a VM or a migration, and Chip for a filter the viewer can remove.",
      },
    },
  },
  args: { children: "libvirt", variant: "solid" },
  argTypes: {
    variant: { control: "inline-radio", options: ["solid", "outline"] },
    tone: { control: "select", options: [undefined, ...tones] },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Neutral: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>libvirt</Badge>
      <Badge>qcow2</Badge>
      <Badge>4 CPU</Badge>
      <Badge variant="outline">8Gi</Badge>
      <Badge variant="outline">v1beta1</Badge>
    </div>
  ),
};

export const Solid: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      {tones.map((t) => (
        <Badge key={t} tone={t}>
          {t}
        </Badge>
      ))}
    </div>
  ),
};

export const Outline: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      {tones.map((t) => (
        <Badge key={t} tone={t} variant="outline">
          {t}
        </Badge>
      ))}
    </div>
  ),
};

export const Counts: Story = {
  render: () => (
    <div className="flex items-center gap-2 text-label text-ink">
      Stopped <Badge tone="idle">12</Badge>
      Failed <Badge tone="error">2</Badge>
    </div>
  ),
};
