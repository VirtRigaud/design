import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../Badge/Badge.tsx";
import { EmptyState } from "../EmptyState/EmptyState.tsx";
import { StatusBadge } from "../StatusBadge/StatusBadge.tsx";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./Table.tsx";

const meta = {
  title: "Components/Table",
  component: Table,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Compares many resources of one kind: the VirtualMachines in a namespace, the migrations of a batch. Headings are mono overlines; identifiers go in `mono` cells; phases are StatusBadges. The frame scrolls sideways on a narrow screen rather than wrapping cells. Use a DescriptionList for the details of a single resource, and show an EmptyState instead of an empty table.",
      },
    },
  },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

const vms = [
  { name: "web-01", phase: "Running", provider: "vsphere-prod", type: "vsphere", klass: "web-tier", ips: "192.0.2.11" },
  { name: "web-02", phase: "Running", provider: "pve-lab", type: "proxmox", klass: "web-tier", ips: "192.0.2.12" },
  { name: "db-01", phase: "Stopped", provider: "vsphere-prod", type: "vsphere", klass: "small", ips: "" },
  { name: "app-01", phase: "Provisioning", provider: "libvirt-lab", type: "libvirt", klass: "web-tier", ips: "" },
  { name: "batch-01", phase: "Failed", provider: "libvirt-lab", type: "libvirt", klass: "small", ips: "" },
];

function VMTable() {
  return (
    <Table aria-label="Virtual machines">
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Phase</TableHead>
          <TableHead>Provider</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Class</TableHead>
          <TableHead>IPs</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {vms.map((vm) => (
          <TableRow key={vm.name}>
            <TableCell mono>{vm.name}</TableCell>
            <TableCell>
              <StatusBadge state={vm.phase} />
            </TableCell>
            <TableCell mono>{vm.provider}</TableCell>
            <TableCell>
              <Badge>{vm.type}</Badge>
            </TableCell>
            <TableCell mono>{vm.klass}</TableCell>
            <TableCell mono className={vm.ips ? undefined : "text-muted"}>
              {vm.ips || "None"}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export const Default: Story = { render: () => <VMTable /> };

export const Narrow: Story = {
  render: () => (
    <div className="max-w-xs">
      <VMTable />
    </div>
  ),
};

export const Empty: Story = {
  render: () => (
    <EmptyState
      title="No virtual machines in default"
      description="Create a VirtualMachine that names a Provider, a VMClass and a VMImage, and it shows up here."
    />
  ),
};
