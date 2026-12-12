import type { Meta, StoryObj } from "@storybook/react-vite";
import { Boxes, Cpu, LayoutGrid, ArrowRightLeft, Server } from "lucide-react";
import { Logo } from "../Logo/Logo.tsx";
import { Sidebar, SidebarItem, SidebarSection } from "./Sidebar.tsx";

const meta = {
  title: "Components/Sidebar",
  component: Sidebar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          'The console\'s navigation column on the side surface: an optional header, labelled sections of items, an optional footer. The active item sits on the surface tone with the accent line on its left and `aria-current="page"`. Items take `href`, or `asChild` for a router Link. Use it for the console shell; for the docs tree, use DocsNav.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="h-[560px]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Sidebar
      {...args}
      header={<Logo lockup="inline" className="h-7" />}
      footer={
        <>
          <span className="font-mono">namespace default</span>
          <span className="font-mono">v0.4.3</span>
        </>
      }
    >
      <SidebarSection>
        <SidebarItem href="#overview" icon={<LayoutGrid />}>
          Overview
        </SidebarItem>
      </SidebarSection>
      <SidebarSection title="Inventory">
        <SidebarItem href="#vms" icon={<Server />} count={38} active>
          Virtual machines
        </SidebarItem>
        <SidebarItem href="#migrations" icon={<ArrowRightLeft />} count={2}>
          Migrations
        </SidebarItem>
      </SidebarSection>
      <SidebarSection title="Platform">
        <SidebarItem href="#providers" icon={<Boxes />} count={3}>
          Providers
        </SidebarItem>
        <SidebarItem href="#classes" icon={<Cpu />} count={6}>
          Classes
        </SidebarItem>
      </SidebarSection>
    </Sidebar>
  ),
};

export const Minimal: Story = {
  render: () => (
    <Sidebar>
      <SidebarSection title="Inventory">
        <SidebarItem href="#vms" active>
          Virtual machines
        </SidebarItem>
        <SidebarItem href="#migrations">Migrations</SidebarItem>
      </SidebarSection>
    </Sidebar>
  ),
};
