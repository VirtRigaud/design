import type { Meta, StoryObj } from "@storybook/react-vite";
import { MIGRATION_PHASES, Phases } from "./Phases.tsx";

const meta = {
  title: "Components/Phases",
  component: Phases,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The path of a resource through its phases, as numbered segments: done ones underlined in green, the current one in blue, a failed one on the danger tint. VirtualMachine phases by default; pass MIGRATION_PHASES for a VMMigration. Pass the resource's phase as `current`. Use it on a detail page; in a table row, use StatusBadge.",
      },
    },
  },
  args: { phases: MIGRATION_PHASES, current: "Exporting", failed: false, complete: false },
  argTypes: {
    current: { control: "select", options: [...MIGRATION_PHASES] },
  },
} satisfies Meta<typeof Phases>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const VirtualMachine: Story = {
  args: { phases: undefined, current: "Provisioning" },
};

export const States: Story = {
  render: () => (
    <div className="grid gap-4">
      <Phases current="Pending" aria-label="web-01" />
      <Phases current="Provisioning" aria-label="web-02" />
      <Phases current="Running" complete aria-label="db-01" />
      <Phases current="Provisioning" failed aria-label="app-01" />
    </div>
  ),
};

export const WithDetails: Story = {
  args: {
    current: undefined,
    phases: [
      { label: "Validating", detail: "Source and target checked", state: "done" },
      { label: "Exporting", detail: "12.4 GiB staged on S3", state: "done" },
      { label: "Importing", detail: "qcow2 to libvirt-lab", state: "current" },
      { label: "Creating", detail: "app-01-migrated" },
    ],
  },
};
