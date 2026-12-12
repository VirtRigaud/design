import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button.tsx";
import { DescriptionList } from "../DescriptionList/DescriptionList.tsx";
import { StatusBadge } from "../StatusBadge/StatusBadge.tsx";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./Card.tsx";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A surface that groups the details of one thing: a VirtualMachine's placement, a VMClass, a migration's storage. CardHeader holds the title and, on the right, a status or an action; CardFooter holds the actions under a hairline. The inset variant sits one tone down, for a card inside a panel. Do not nest cards on the same tone, and do not use a card to frame a whole page.",
      },
    },
  },
  args: { variant: "default" },
  argTypes: { variant: { control: "inline-radio", options: ["default", "inset"] } },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Card {...args} className="max-w-lg">
      <CardHeader>
        <CardTitle>app-01</CardTitle>
        <StatusBadge state="Running" />
      </CardHeader>
      <CardContent>
        <DescriptionList
          items={[
            { term: "Provider", value: "libvirt-lab" },
            { term: "Class", value: "web-tier" },
            { term: "Image", value: "ubuntu-24" },
            { term: "IPs", value: "192.0.2.21" },
          ]}
        />
      </CardContent>
      <CardFooter>
        <Button variant="secondary">Take snapshot</Button>
        <Button variant="danger">Delete VM</Button>
      </CardFooter>
    </Card>
  ),
};

export const Inset: Story = {
  render: () => (
    <Card variant="inset" className="max-w-lg">
      <CardHeader>
        <CardTitle>VMClass web-tier</CardTitle>
      </CardHeader>
      <CardContent>
        <DescriptionList
          items={[
            { term: "CPU", value: "4" },
            { term: "Memory", value: "8Gi" },
            { term: "Firmware", value: "UEFI" },
          ]}
        />
      </CardContent>
    </Card>
  ),
};

export const TextOnly: Story = {
  render: () => (
    <Card className="max-w-lg">
      <CardHeader>
        <CardTitle>One provider per VM</CardTitle>
      </CardHeader>
      <CardContent className="text-sub">
        spec.providerRef cannot change once a VM is bound to a provider. To move a VM to another provider, create a
        VMMigration.
      </CardContent>
    </Card>
  ),
};
