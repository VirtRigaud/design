import type { Meta, StoryObj } from "@storybook/react-vite";
import { Activity, ArrowRightLeft, Boxes, Camera, Container, ShieldCheck } from "lucide-react";
import { FeatureCell, FeatureGrid } from "./FeatureGrid.tsx";

const meta = {
  title: "Patterns/FeatureGrid",
  component: FeatureGrid,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Surface cells separated by hairlines, as many to a row as fit. Each FeatureCell has an optional icon and mono label, a title and a short paragraph. Use it for the handful of things a site page says about the project; for navigation, use cards with links.",
      },
    },
  },
  args: { minWidth: 260 },
} satisfies Meta<typeof FeatureGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <FeatureGrid {...args}>
      <FeatureCell icon={<Boxes />} label="VirtualMachine" title="One API for three hypervisors">
        The same manifest shape describes a VM on vSphere, libvirt/KVM or Proxmox VE. The Provider decides how it is
        made.
      </FeatureCell>
      <FeatureCell icon={<ArrowRightLeft />} label="VMMigration" title="Move a VM between providers">
        Export, staging on S3 or NFS, import and a check of the target VM, as one resource with a phase.
      </FeatureCell>
      <FeatureCell icon={<Camera />} label="VMSnapshot" title="Snapshot and revert">
        A snapshot is a resource with a phase of its own, and a VM reverts by naming one.
      </FeatureCell>
      <FeatureCell icon={<Container />} label="Provider" title="Each provider in its own pod">
        The manager talks gRPC to one Deployment per Provider, with that provider&apos;s credentials and nothing else.
      </FeatureCell>
      <FeatureCell icon={<ShieldCheck />} label="Security" title="mTLS and signed releases">
        Provider traffic can require mutual TLS, and images are signed with an SBOM attached.
      </FeatureCell>
      <FeatureCell icon={<Activity />} label="Operate" title="Conditions, events and metrics">
        Every kind reports standard conditions, and the manager and providers expose Prometheus metrics.
      </FeatureCell>
    </FeatureGrid>
  ),
};

export const Numbered: Story = {
  render: () => (
    <FeatureGrid minWidth={220}>
      {["Validating", "Exporting", "Importing", "Creating"].map((s, i) => (
        <FeatureCell key={s} label={String(i + 1).padStart(2, "0")} title={s} />
      ))}
    </FeatureGrid>
  ),
};
