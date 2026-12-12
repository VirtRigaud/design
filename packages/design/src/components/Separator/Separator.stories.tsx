import type { Meta, StoryObj } from "@storybook/react-vite";
import { Separator } from "./Separator.tsx";

const meta = {
  title: "Components/Separator",
  component: Separator,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A hairline between groups of content: sections of a VM's detail page, items in a toolbar. Prefer space to a line; reach for a separator only when space alone does not group the content. Decorative unless `decorative={false}`.",
      },
    },
  },
  args: { orientation: "horizontal" },
  argTypes: { orientation: { control: "inline-radio", options: ["horizontal", "vertical"] } },
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="max-w-md text-label text-ink">
      <p className="m-0 mb-3">app-01 in vsphere-prod</p>
      <Separator {...args} />
      <p className="m-0 mt-3 text-sub">libvirt-lab · 192.0.2.21</p>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div className="flex h-5 items-center gap-3 text-label text-ink">
      <span>31 Running</span>
      <Separator orientation="vertical" />
      <span>6 Stopped</span>
      <Separator orientation="vertical" />
      <span>1 Failed</span>
    </div>
  ),
};
