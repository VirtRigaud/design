import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatTile } from "./StatTile.tsx";

const meta = {
  title: "Components/StatTile",
  component: StatTile,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "One reading in a summary band: a label, a large number, and an optional unit, context line and delta. A tone adds a bar and a status shape; the number stays in ink and the label says what it counts. Use a row of tiles at the top of a list page; for a share of a whole, use Gauge.",
      },
    },
  },
  args: { label: "Virtual machines", value: 38, unit: "VMs", detail: "31 Running · 6 Stopped · 1 Failed" },
  argTypes: {
    tone: {
      control: "select",
      options: [undefined, "ready", "progress", "accent", "idle", "warning", "error", "unknown"],
    },
    deltaTone: {
      control: "select",
      options: [undefined, "ready", "progress", "accent", "idle", "warning", "error", "unknown"],
    },
  },
} satisfies Meta<typeof StatTile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Tones: Story = {
  render: () => (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <StatTile label="Running" value={31} tone="ready" delta="+3 since 09:00" deltaTone="ready" />
      <StatTile label="Provisioning" value={4} tone="progress" detail="vsphere-prod, pve-lab" />
      <StatTile label="Stopped" value={6} tone="idle" detail="spec.powerState is Off" />
      <StatTile label="Failed" value={1} tone="error" detail="web-02 on libvirt-lab" />
    </div>
  ),
};

export const Mono: Story = {
  args: { label: "Manager", value: "v0.4.2", unit: undefined, detail: "virtrigaud-system", mono: true },
};

export const SummaryBand: Story = {
  render: () => (
    <div className="grid gap-3 sm:grid-cols-3">
      <StatTile label="VMs" value={38} detail="31 Running" />
      <StatTile label="Migrations" value={2} detail="1 Importing · 1 Ready" />
      <StatTile label="Providers" value={3} detail="vsphere-prod, libvirt-lab, pve-lab" />
    </div>
  ),
};
