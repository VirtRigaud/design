import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowRightLeft, Boxes, Camera, Cpu, Server } from "lucide-react";
import {
  Alert,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  DescriptionList,
  Gauge,
  Logo,
  MIGRATION_PHASES,
  PageHeader,
  Phases,
  Sidebar,
  SidebarItem,
  SidebarSection,
  StatTile,
  StatusBadge,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../index.ts";

const meta = {
  title: "Pages/Console",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "An operator console composed only of the package's components. VirtRigaud has no console today; this is a proposal, and everything on it maps to a field kubectl already shows.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const vms = [
  {
    name: "web-01",
    phase: "Running",
    provider: "vsphere-prod",
    klass: "web-tier",
    image: "ubuntu-24",
    ips: "192.0.2.11",
  },
  { name: "web-02", phase: "Running", provider: "pve-lab", klass: "web-tier", image: "ubuntu-24", ips: "192.0.2.12" },
  { name: "db-01", phase: "Stopped", provider: "vsphere-prod", klass: "small", image: "ubuntu-24", ips: "" },
  {
    name: "app-01",
    phase: "Reconfiguring",
    provider: "libvirt-lab",
    klass: "web-tier",
    image: "debian-12",
    ips: "192.0.2.21",
  },
  { name: "batch-01", phase: "Failed", provider: "libvirt-lab", klass: "small", image: "debian-12", ips: "" },
];

function Shell({ active, children }: { active: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-[760px] bg-bg">
      <Sidebar
        className="hidden h-auto md:flex"
        header={<Logo lockup="inline" className="h-7" />}
        footer={<span className="font-mono">namespace default · v0.4.2</span>}
      >
        <SidebarSection title="Workloads">
          <SidebarItem href="#" icon={<Server aria-hidden />} active={active === "vms"}>
            Virtual machines
          </SidebarItem>
          <SidebarItem href="#" icon={<ArrowRightLeft aria-hidden />} active={active === "migrations"}>
            Migrations
          </SidebarItem>
          <SidebarItem href="#" icon={<Camera aria-hidden />}>
            Snapshots
          </SidebarItem>
        </SidebarSection>
        <SidebarSection title="Platform">
          <SidebarItem href="#" icon={<Boxes aria-hidden />}>
            Providers
          </SidebarItem>
          <SidebarItem href="#" icon={<Cpu aria-hidden />}>
            Classes
          </SidebarItem>
        </SidebarSection>
      </Sidebar>
      <main className="grid min-w-0 flex-1 content-start gap-6 p-6 md:p-8">{children}</main>
    </div>
  );
}

export const VirtualMachines: Story = {
  render: () => (
    <Shell active="vms">
      <PageHeader
        title="Virtual machines"
        description="Every VM in this namespace, whichever provider runs it."
        breadcrumbs={<Breadcrumbs items={[{ label: "default", href: "#" }, { label: "Virtual machines" }]} />}
        actions={<Button>Create VM</Button>}
      />
      <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(180px,1fr))]">
        <StatTile label="Virtual machines" value={38} detail="3 providers" />
        <StatTile label="Running" value={31} tone="ready" />
        <StatTile label="Stopped" value={5} tone="idle" />
        <StatTile label="Failed" value={1} tone="error" detail="batch-01" />
      </div>
      <Table aria-label="Virtual machines">
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Phase</TableHead>
            <TableHead>Provider</TableHead>
            <TableHead>Class</TableHead>
            <TableHead>Image</TableHead>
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
              <TableCell mono>{vm.klass}</TableCell>
              <TableCell mono>{vm.image}</TableCell>
              <TableCell mono className={vm.ips ? undefined : "text-muted"}>
                {vm.ips || "None"}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Shell>
  ),
};

export const Migration: Story = {
  render: () => (
    <Shell active="migrations">
      <PageHeader
        mono
        title="app-01-to-vsphere"
        status={<StatusBadge state="Importing" />}
        description="app-01 on libvirt-lab to app-01-migrated on vsphere-prod"
        breadcrumbs={<Breadcrumbs items={[{ label: "Migrations", href: "#" }, { label: "app-01-to-vsphere" }]} />}
        actions={<Button variant="secondary">View YAML</Button>}
      />
      <div className="overflow-x-auto">
        <Phases
          className="min-w-[760px]"
          phases={MIGRATION_PHASES.filter((p) => p !== "Snapshotting")}
          current="Importing"
          aria-label="Migration of app-01"
        />
      </div>
      <Alert tone="progress" title="The source VM is untouched">
        app-01 stays on libvirt-lab until you delete it. spec.source.deleteAfterMigration is false.
      </Alert>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Transfer</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <Gauge label="Disk" value={18} max={40} tone="progress" valueText="18 of 40 GiB" />
            <DescriptionList
              items={[
                { term: "Storage", value: "s3" },
                { term: "Bucket", value: "virtrigaud" },
                { term: "Transfer mode", value: "relay" },
                { term: "Verify checksums", value: "true" },
              ]}
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Target</CardTitle>
          </CardHeader>
          <CardContent>
            <DescriptionList
              items={[
                { term: "VM", value: "app-01-migrated" },
                { term: "Provider", value: "vsphere-prod" },
                { term: "Class", value: "web-tier" },
                { term: "Network", value: "app-net" },
              ]}
            />
          </CardContent>
        </Card>
      </div>
    </Shell>
  ),
};
