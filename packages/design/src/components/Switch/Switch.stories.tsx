import type { Meta, StoryObj } from "@storybook/react-vite";
import { Label } from "../Label/Label.tsx";
import { Switch } from "./Switch.tsx";

const meta = {
  title: "Components/Switch",
  component: Switch,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "An on/off setting that applies as soon as it is flipped, such as powering a VM on. Put a Label beside it that names the setting, not the action. Use a Checkbox, not this, for an option a form submits later.",
      },
    },
  },
  args: { "aria-label": "Powered on" },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const States: Story = {
  render: () => (
    <div className="grid gap-3">
      <div className="flex items-center gap-3">
        <Switch id="sw-1" />
        <Label htmlFor="sw-1">Off</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="sw-2" defaultChecked />
        <Label htmlFor="sw-2">On</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="sw-3" disabled />
        <Label htmlFor="sw-3">Disabled</Label>
      </div>
    </div>
  ),
};

export const WithLabel: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Switch id="sw-power" defaultChecked />
      <Label htmlFor="sw-power">Powered on</Label>
    </div>
  ),
};
