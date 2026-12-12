import type { Meta, StoryObj } from "@storybook/react-vite";
import { Server } from "lucide-react";
import { Button } from "./Button.tsx";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A button starts an action on a VM, a migration or a provider. Use one primary per view for the action the view exists for (Create VM); secondary for every other action; ghost for toolbars; danger for Delete, always behind a confirmation. Use a link, not a button, to navigate.",
      },
    },
  },
  args: { children: "Create VM", variant: "primary", size: "md" },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "ghost", "danger"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg", "icon"] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Create VM</Button>
      <Button variant="secondary">Take snapshot</Button>
      <Button variant="ghost">View YAML</Button>
      <Button variant="danger">Delete VM</Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Start</Button>
      <Button>Create VM</Button>
      <Button size="lg">Get started</Button>
      <Button size="icon" variant="secondary" aria-label="VMs">
        <Server aria-hidden="true" />
      </Button>
    </div>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <Button variant="secondary">
      <Server aria-hidden="true" />
      Create VM
    </Button>
  ),
};

export const Disabled: Story = { args: { disabled: true } };

export const AsLink: Story = {
  render: () => (
    <Button asChild variant="secondary">
      <a href="#vms">View VMs</a>
    </Button>
  ),
};
