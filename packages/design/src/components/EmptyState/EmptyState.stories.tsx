import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchX, Server } from "lucide-react";
import { Button } from "../Button/Button.tsx";
import { EmptyState } from "./EmptyState.tsx";

const meta = {
  title: "Components/EmptyState",
  component: EmptyState,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "What a list or panel shows when it has nothing to show: no VirtualMachines yet, no VMs matching the filters. One sentence says why it is empty, and one action is the way out. Use an Alert, not this, when the list is empty because something failed.",
      },
    },
  },
  args: {
    icon: Server,
    title: "No virtual machines yet",
    description: "Create a VirtualMachine that names a Provider, a VMClass and a VMImage, and it shows up here.",
    action: <Button>Create VM</Button>,
  },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NoMatches: Story = {
  args: {
    icon: SearchX,
    title: "No VMs match these filters",
    description: "No Running VM uses the provider pve-lab.",
    action: <Button variant="secondary">Clear filters</Button>,
  },
};

export const TitleOnly: Story = {
  args: { icon: undefined, title: "No events in the last hour", description: undefined, action: undefined },
};
