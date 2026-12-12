import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./Select.tsx";

const meta = {
  title: "Components/Select",
  component: Select,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Picks one value from a list too long for a SegmentedControl: a provider, a VMClass, a namespace. The trigger is drawn like Input; use `mono` for identifiers. Give the trigger a name, through Field or `aria-label`. Use a SegmentedControl for two to four short options.",
      },
    },
  },
  args: { defaultValue: "vsphere-prod" },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Select {...args}>
      <SelectTrigger aria-label="Provider" className="max-w-xs">
        <SelectValue placeholder="Pick a provider" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="vsphere-prod">vsphere-prod</SelectItem>
        <SelectItem value="libvirt-lab">libvirt-lab</SelectItem>
        <SelectItem value="pve-lab" disabled>
          pve-lab (not healthy)
        </SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const Placeholder: Story = {
  args: { defaultValue: undefined },
  render: Default.render,
};

export const Mono: Story = {
  render: () => (
    <Select defaultValue="small">
      <SelectTrigger mono aria-label="VMClass" className="max-w-sm">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>General</SelectLabel>
          <SelectItem value="small" className="font-mono text-mono">
            small · 2 CPU, 4Gi
          </SelectItem>
          <SelectItem value="web-tier" className="font-mono text-mono">
            web-tier · 4 CPU, 8Gi
          </SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Memory</SelectLabel>
          <SelectItem value="high-memory" className="font-mono text-mono">
            high-memory · 8 CPU, 64Gi
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Select defaultValue="default" disabled>
      <SelectTrigger aria-label="Namespace" className="max-w-xs">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="default">default</SelectItem>
      </SelectContent>
    </Select>
  ),
};
