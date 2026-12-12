import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SegmentedControl } from "./SegmentedControl.tsx";

const meta = {
  title: "Components/SegmentedControl",
  component: SegmentedControl,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A single choice among two to four short options, shown all at once: which VMs a list shows, a time range, the firmware. It is a radio group: arrow keys move the choice, and only the chosen option is in the tab order. Use a Select for longer lists, and Tabs to switch between views of a resource.",
      },
    },
  },
  args: {
    "aria-label": "VM phase",
    value: "all",
    onChange: () => {},
    options: [
      { value: "all", label: "All" },
      { value: "Running", label: "Running" },
      { value: "Stopped", label: "Stopped" },
      { value: "Failed", label: "Failed" },
    ],
  },
} satisfies Meta<typeof SegmentedControl<string>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Render(args) {
    const [value, setValue] = React.useState(args.value);
    return <SegmentedControl {...args} value={value} onChange={setValue} />;
  },
};

export const Small: Story = {
  args: {
    "aria-label": "Time range",
    value: "1h",
    size: "sm",
    options: [
      { value: "15m", label: "15m" },
      { value: "1h", label: "1h" },
      { value: "24h", label: "24h" },
    ],
  },
  render: Default.render,
};

export const WithHints: Story = {
  args: {
    "aria-label": "Firmware",
    value: "uefi",
    fill: true,
    className: "max-w-md",
    options: [
      { value: "uefi", label: "UEFI", hint: "The default for new VMs" },
      { value: "bios", label: "BIOS", hint: "For older images" },
    ],
  },
  render: Default.render,
};
