import type { Meta, StoryObj } from "@storybook/react-vite";
import { Label } from "../Label/Label.tsx";
import { Checkbox } from "./Checkbox.tsx";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A checkbox for an option that takes effect when a form is submitted, or for selecting rows in a table. Put a Label beside it. Use a Switch, not this, for a setting that applies at once.",
      },
    },
  },
  args: { "aria-label": "Select app-01" },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const States: Story = {
  render: () => (
    <div className="grid gap-3">
      <div className="flex items-center gap-2">
        <Checkbox id="cb-1" />
        <Label htmlFor="cb-1">Unchecked</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="cb-2" defaultChecked />
        <Label htmlFor="cb-2">Checked</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="cb-3" checked="indeterminate" />
        <Label htmlFor="cb-3">Some VMs selected</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="cb-4" disabled />
        <Label htmlFor="cb-4">Disabled</Label>
      </div>
    </div>
  ),
};

export const WithLabel: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="cb-off" defaultChecked />
      <Label htmlFor="cb-off">Power off the VM before the migration starts</Label>
    </div>
  ),
};
