import type { Meta, StoryObj } from "@storybook/react-vite";
import { DescriptionList } from "../DescriptionList/DescriptionList.tsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./Tabs.tsx";

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Switches between views of one resource without leaving the page: a VirtualMachine's overview, snapshots, conditions and events. The selected tab is ink over an accent underline. Arrow keys move between tabs. Use links in a nav, not tabs, to move between pages, and a SegmentedControl to pick a value.",
      },
    },
  },
  args: { defaultValue: "overview" },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Tabs {...args} className="max-w-xl">
      <TabsList aria-label="app-01">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="resources">Resources</TabsTrigger>
        <TabsTrigger value="events">Events</TabsTrigger>
        <TabsTrigger value="yaml" disabled>
          YAML
        </TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <DescriptionList
          items={[
            { term: "Provider", value: "libvirt-lab" },
            { term: "Class", value: "web-tier" },
            { term: "IPs", value: "192.0.2.21" },
          ]}
        />
      </TabsContent>
      <TabsContent value="resources">
        <DescriptionList
          items={[
            { term: "CPU", value: "4" },
            { term: "Memory", value: "8Gi" },
          ]}
        />
      </TabsContent>
      <TabsContent value="events" className="text-body text-sub">
        VMCreated: libvirt-lab created app-01, 4 minutes ago.
      </TabsContent>
    </Tabs>
  ),
};
