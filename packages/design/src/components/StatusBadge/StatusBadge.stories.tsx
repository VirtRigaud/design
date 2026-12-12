import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatusBadge } from "./StatusBadge.tsx";

const meta = {
  title: "Components/StatusBadge",
  component: StatusBadge,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The phase of a VirtualMachine, a VMMigration or another VirtRigaud resource: a shape and a colour for the state beside its name, written exactly as the API writes it. Pass the raw phase; the tone is looked up. Phases with work under way pulse. The shapes differ as well as the colours, so a list still reads in greyscale. Use Badge, not this, for counts and labels.",
      },
    },
  },
  args: { state: "Running" },
} satisfies Meta<typeof StatusBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const VirtualMachinePhases: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-4">
      {["Pending", "Provisioning", "Running", "Stopped", "Reconfiguring", "Deleting", "Failed", "Unknown"].map((s) => (
        <StatusBadge key={s} state={s} />
      ))}
    </div>
  ),
};

export const MigrationPhases: Story = {
  render: () => (
    <div className="flex flex-wrap gap-6">
      {["Validating", "Snapshotting", "Exporting", "Importing", "Creating", "Validating-Target", "Ready", "Failed"].map(
        (s) => (
          <StatusBadge key={s} state={s} />
        ),
      )}
    </div>
  ),
};

export const Warning: Story = {
  render: () => (
    <StatusBadge state="Healthy" tone="warning">
      Not healthy
    </StatusBadge>
  ),
};
