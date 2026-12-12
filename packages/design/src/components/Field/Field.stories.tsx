import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "../Input/Input.tsx";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../Select/Select.tsx";
import { Field } from "./Field.tsx";

const meta = {
  title: "Components/Field",
  component: Field,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A labelled form control with optional hint and error text. Field passes the control its id, `aria-describedby` (the hint, then the error) and `aria-invalid`, so pass it one control element, or a render function for a control that needs the props elsewhere. The error says what is wrong and how to fix it. Use a bare Label only for a checkbox or switch beside its text.",
      },
    },
  },
  args: {
    id: "field-vm",
    label: "VM name",
    hint: "Lowercase letters, digits and dashes.",
    children: <Input defaultValue="app-01" />,
  },
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Required: Story = {
  args: {
    id: "field-endpoint",
    label: "Endpoint",
    required: true,
    hint: "The libvirt URI, over SSH.",
    children: <Input variant="mono" placeholder="qemu+ssh://kvm-01.example.com/system" />,
  },
};

export const WithError: Story = {
  args: {
    id: "field-endpoint-error",
    label: "Endpoint",
    hint: "The libvirt URI, over SSH.",
    error: "Add the user and /system, as in qemu+ssh://virtrigaud@kvm-01.example.com/system.",
    children: <Input variant="mono" defaultValue="kvm-01.example.com" />,
  },
};

export const WithSelect: Story = {
  args: {
    id: "field-provider",
    label: "Provider",
    hint: "A VM stays on its provider. Use a VMMigration to move it later.",
    children: (control) => (
      <Select defaultValue="vsphere-prod">
        <SelectTrigger {...control}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="vsphere-prod">vsphere-prod</SelectItem>
          <SelectItem value="libvirt-lab">libvirt-lab</SelectItem>
        </SelectContent>
      </Select>
    ),
  },
};
