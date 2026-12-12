import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./Input.tsx";

const meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A single-line text control. Use the mono variant for identifiers the viewer types or pastes: an endpoint, an IP address, an image digest. Always give it a name: wrap it in Field, which wires the label, hint and error. Never put a real password or token in a story or an example.",
      },
    },
  },
  args: { placeholder: "app-01", "aria-label": "VM name", variant: "default" },
  argTypes: { variant: { control: "inline-radio", options: ["default", "mono"] } },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Mono: Story = {
  args: { variant: "mono", defaultValue: "https://vcenter.example.com", "aria-label": "Endpoint" },
};

export const Invalid: Story = {
  args: { defaultValue: "App_01", "aria-invalid": true, "aria-label": "VM name" },
};

export const Disabled: Story = {
  args: { variant: "mono", defaultValue: "vm-4127", disabled: true, "aria-label": "VM ID" },
};
