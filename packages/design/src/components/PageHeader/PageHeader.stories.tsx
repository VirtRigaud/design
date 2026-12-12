import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button.tsx";
import { StatusBadge } from "../StatusBadge/StatusBadge.tsx";
import { Breadcrumbs, PageHeader } from "./PageHeader.tsx";

const meta = {
  title: "Components/PageHeader",
  component: PageHeader,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The top of a console page: breadcrumbs, the h1 with an optional status beside it, a one-line description, and the page actions at the end of the row. Use `mono` when the title is a resource name. One per page; inside a card, use the card's own header.",
      },
    },
  },
  args: {
    title: "VirtualMachines",
    description: "Every VM in the namespace default, across all three providers.",
  },
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    actions: (
      <>
        <Button variant="secondary">Export</Button>
        <Button>Create VM</Button>
      </>
    ),
  },
};

export const ResourceDetail: Story = {
  args: {
    title: "app-01",
    mono: true,
    description: "libvirt-lab · web-tier · 192.0.2.21",
    status: <StatusBadge state="Reconfiguring" />,
    breadcrumbs: (
      <Breadcrumbs
        items={[{ label: "default", href: "#ns" }, { label: "VirtualMachines", href: "#vms" }, { label: "app-01" }]}
      />
    ),
    actions: (
      <>
        <Button variant="secondary">View YAML</Button>
        <Button variant="danger">Delete VM</Button>
      </>
    ),
  },
};

export const TitleOnly: Story = { args: { description: undefined } };
