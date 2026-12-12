import type { Meta, StoryObj } from "@storybook/react-vite";
import { DocsNav } from "./DocsNav.tsx";

const meta = {
  title: "Patterns/DocsNav",
  component: DocsNav,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          'The docs sidebar: groups with an overline title and a tree of pages. The current page sits on the accent tint with `aria-current="page"`; child pages indent under a hairline. Pass `onNavigate` for an app that routes on the client. Use Sidebar, not this, in the console.',
      },
    },
  },
  args: {
    groups: [
      {
        title: "Start",
        items: [
          { label: "Overview", href: "#overview" },
          { label: "Quickstart", href: "#quickstart" },
          { label: "Install with Helm", href: "#install" },
        ],
      },
      {
        title: "Guides",
        items: [
          {
            label: "Providers",
            href: "#providers",
            items: [
              { label: "vSphere", href: "#vsphere" },
              { label: "libvirt", href: "#libvirt", current: true },
              { label: "Proxmox VE", href: "#proxmox" },
            ],
          },
          { label: "VM migration", href: "#migration" },
          { label: "Snapshots and revert", href: "#snapshots" },
        ],
      },
      {
        title: "Operate",
        items: [
          { label: "Observability", href: "#observability" },
          { label: "Upgrade guide", href: "#upgrade" },
        ],
      },
    ],
  },
  decorators: [
    (Story) => (
      <div className="flex h-[640px]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DocsNav>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
