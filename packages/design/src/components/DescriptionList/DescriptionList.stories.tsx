import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatusBadge } from "../StatusBadge/StatusBadge.tsx";
import { DescriptionDetails, DescriptionList, DescriptionTerm } from "./DescriptionList.tsx";

const meta = {
  title: "Components/DescriptionList",
  component: DescriptionList,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Key/value pairs for the details of one resource: a VirtualMachine's provider, class and addresses, a Provider's endpoint. Keys are muted; values are set in JetBrains Mono and wrap anywhere. Mark a value `mono: false` when it is words or a StatusBadge. Use a Table, not this, to compare many resources.",
      },
    },
  },
  args: {
    items: [
      { term: "Provider", value: "vsphere-prod" },
      { term: "Class", value: "web-tier" },
      { term: "Image", value: "ubuntu-24" },
      { term: "IPs", value: "192.0.2.21" },
    ],
  },
} satisfies Meta<typeof DescriptionList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithStatus: Story = {
  args: {
    items: [
      { term: "Phase", value: <StatusBadge state="Running" />, mono: false },
      { term: "Power", value: "On", mono: false },
      { term: "Endpoint", value: "https://vcenter.example.com" },
      { term: "ID", value: "vm-4127" },
    ],
  },
};

export const Composed: Story = {
  args: { items: undefined },
  render: () => (
    <DescriptionList>
      <DescriptionTerm>VM</DescriptionTerm>
      <DescriptionDetails>app-01</DescriptionDetails>
      <DescriptionTerm>CPU</DescriptionTerm>
      <DescriptionDetails>4</DescriptionDetails>
      <DescriptionTerm>Memory</DescriptionTerm>
      <DescriptionDetails>8Gi</DescriptionDetails>
      <DescriptionTerm>Last reconfigured</DescriptionTerm>
      <DescriptionDetails mono={false}>4 minutes ago</DescriptionDetails>
    </DescriptionList>
  ),
};
