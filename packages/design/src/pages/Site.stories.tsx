import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowRightLeft, Boxes, Camera, Container } from "lucide-react";
import {
  Button,
  FeatureCell,
  FeatureGrid,
  Hero,
  SiteFooter,
  SiteHeader,
  SiteSection,
  Terminal,
  ThemeToggle,
} from "../index.ts";

const meta = {
  title: "Pages/Site",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: "The project site's homepage, composed only of the package's components.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Homepage: Story = {
  render: () => (
    <div className="bg-bg">
      <SiteHeader
        links={[
          { label: "Docs", href: "#" },
          { label: "Examples", href: "#" },
          { label: "Releases", href: "#" },
        ]}
        githubHref="https://github.com/VirtRigaud/virtrigaud"
        themeToggle={<ThemeToggle compact />}
        actions={<Button size="sm">Get started</Button>}
      />
      <Hero
        overline="Kubernetes · virtual machines"
        title="One API for the VMs you already run."
        lead="VirtRigaud manages virtual machines on vSphere, libvirt/KVM and Proxmox VE as Kubernetes resources, and moves them from one to another."
        actions={
          <>
            <Button size="lg">Get started</Button>
            <Button size="lg" variant="secondary">
              Read the docs
            </Button>
          </>
        }
        visual={
          <Terminal
            title="kubectl"
            lines={[
              "$ kubectl get virtualmachines",
              "NAME     PHASE          PROVIDER       IPS",
              "web-01   Running        vsphere-prod   192.0.2.11",
              "web-02   Running        pve-lab        192.0.2.12",
              "db-01    Stopped        vsphere-prod",
              "app-01   Provisioning   libvirt-lab",
            ]}
          />
        }
      />
      <SiteSection tone="surface" overline="What it does" title="The same verbs on every hypervisor">
        <FeatureGrid>
          <FeatureCell icon={<Boxes aria-hidden />} title="Create and power">
            A VirtualMachine names a Provider, a class and an image. The manifest keeps its shape when the provider
            changes.
          </FeatureCell>
          <FeatureCell icon={<ArrowRightLeft aria-hidden />} title="Migrate">
            A VMMigration exports a disk, stages it on S3 or NFS, and creates the VM on another provider.
          </FeatureCell>
          <FeatureCell icon={<Camera aria-hidden />} title="Snapshot and clone">
            Snapshots and clones are resources with phases of their own. Linked clones are vSphere only.
          </FeatureCell>
          <FeatureCell icon={<Container aria-hidden />} title="Isolate">
            Each Provider runs in its own pod with its own credentials, and talks to the manager over gRPC.
          </FeatureCell>
        </FeatureGrid>
      </SiteSection>
      <SiteFooter
        tagline="One Kubernetes API for virtual machines on vSphere, libvirt/KVM and Proxmox VE."
        columns={[
          {
            title: "Project",
            links: [
              { label: "GitHub", href: "https://github.com/VirtRigaud/virtrigaud" },
              { label: "Releases", href: "https://github.com/VirtRigaud/virtrigaud/releases" },
            ],
          },
          { title: "Design", links: [{ label: "Design system", href: "https://virtrigaud.github.io/design/" }] },
        ]}
        legal="Apache-2.0"
      />
    </div>
  ),
};
