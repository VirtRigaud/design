import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button.tsx";
import { Strata } from "../Strata/Strata.tsx";
import { Terminal } from "../Terminal/Terminal.tsx";
import { Hero } from "./Hero.tsx";

const meta = {
  title: "Patterns/Hero",
  component: Hero,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The homepage hero: an overline, a display headline, a lead and two calls to action, with either a visual beside them (a Terminal, a Strata) or a strata field growing from the right edge. One per site, at the top of the homepage; other pages open with SiteSection.",
      },
    },
  },
  args: {
    overline: "Kubernetes · virtual machines",
    title: "One API for the VMs you already run.",
    lead: "VirtRigaud manages virtual machines on vSphere, libvirt/KVM and Proxmox VE as Kubernetes resources, and moves them from one to another.",
    actions: (
      <>
        <Button size="lg">Get started</Button>
        <Button size="lg" variant="secondary">
          Read the docs
        </Button>
      </>
    ),
  },
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithTerminal: Story = {
  args: {
    visual: (
      <Terminal
        title="default"
        lines={[
          "$ kubectl get virtualmachines -n default",
          "NAME     PHASE          PROVIDER       IPS",
          "web-01   Running        vsphere-prod   192.0.2.11",
          "web-02   Running        pve-lab        192.0.2.12",
          "db-01    Stopped        vsphere-prod",
          "app-01   Provisioning   libvirt-lab",
        ]}
      />
    ),
  },
};

export const WithStack: Story = {
  args: {
    visual: (
      <div className="flex justify-center">
        <Strata size={220} motion="drop" />
      </div>
    ),
  },
};

export const Plain: Story = { args: { strata: false } };
