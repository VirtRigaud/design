import type { Meta, StoryObj } from "@storybook/react-vite";
import { Gauge } from "./Gauge.tsx";

const meta = {
  title: "Components/Gauge",
  component: Gauge,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A horizontal capacity meter: CPUs allocated on a provider, disk bytes copied. The label and the reading in words sit above the track; the fill takes a tone and turns to warning past `warnAt`. Use it for a share of a whole; for a count, use StatTile; for steps of a run, use StrataBar.",
      },
    },
  },
  args: { label: "Memory allocated", value: 27, max: 38, valueText: "27 of 38 GiB" },
  argTypes: {
    tone: { control: "select", options: ["ready", "progress", "accent", "idle", "warning", "error", "unknown"] },
    warnAt: { control: { type: "range", min: 0, max: 1, step: 0.05 } },
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Gauge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ByProvider: Story = {
  render: () => (
    <div className="grid gap-4">
      <Gauge label="vsphere-prod" value={110} max={120} warnAt={0.85} valueText="110 of 120 CPUs" />
      <Gauge label="libvirt-lab" value={18} max={48} warnAt={0.85} valueText="18 of 48 CPUs" />
      <Gauge label="pve-lab" value={20} max={32} warnAt={0.85} valueText="20 of 32 CPUs" />
    </div>
  ),
};

export const Tones: Story = {
  render: () => (
    <div className="grid gap-4">
      <Gauge label="Running" value={31} max={38} tone="ready" />
      <Gauge label="Copying disk" value={18} max={40} tone="progress" valueText="18 of 40 GiB" />
      <Gauge label="Failed" value={1} max={38} tone="error" />
    </div>
  ),
};

export const Empty: Story = {
  args: { label: "Memory allocated on libvirt-edge", value: 0, max: 0, valueText: "No capacity reported" },
};
