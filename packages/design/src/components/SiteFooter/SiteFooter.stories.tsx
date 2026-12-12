import type { Meta, StoryObj } from "@storybook/react-vite";
import { SiteFooter } from "./SiteFooter.tsx";

const meta = {
  title: "Patterns/SiteFooter",
  component: SiteFooter,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The footer of the VirtRigaud site and docs, on the dark ground in both themes: the logo and a one-line description, link columns, and a bottom row for the licence and a note. Keep it to links; announcements go in AnnouncementBar.",
      },
    },
  },
  args: {
    tagline: "One Kubernetes API for virtual machines on vSphere, libvirt/KVM and Proxmox VE.",
    columns: [
      {
        title: "Project",
        links: [
          { label: "GitHub", href: "https://github.com/VirtRigaud/virtrigaud" },
          { label: "Releases", href: "https://github.com/VirtRigaud/virtrigaud/releases" },
          { label: "Design system", href: "https://virtrigaud.github.io/design/" },
        ],
      },
      {
        title: "Docs",
        links: [
          { label: "Quickstart", href: "#quickstart" },
          { label: "VM migration", href: "#migration" },
          { label: "Metrics", href: "#metrics" },
        ],
      },
      {
        title: "Community",
        links: [
          { label: "Issues", href: "https://github.com/VirtRigaud/virtrigaud/issues" },
          { label: "Security policy", href: "https://github.com/VirtRigaud/virtrigaud/security" },
        ],
      },
    ],
    legal: "Apache-2.0 · The VirtRigaud authors",
    note: "v0.4.3",
  },
} satisfies Meta<typeof SiteFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Minimal: Story = { args: { columns: [], note: undefined } };
