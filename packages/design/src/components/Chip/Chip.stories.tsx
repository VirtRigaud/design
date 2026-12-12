import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button.tsx";
import { Chip } from "./Chip.tsx";

const meta = {
  title: "Components/Chip",
  component: Chip,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "An active filter on a list of VMs or migrations, with a button that removes it. Pass the filter's key as `name` and its value as the child. Use Badge for a label that cannot be removed, and a SegmentedControl or Select to choose a filter.",
      },
    },
  },
  args: { name: "provider", children: "vsphere-prod", onRemove: () => {} },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutRemove: Story = { args: { onRemove: undefined } };

export const FilterBar: Story = {
  render: function Render() {
    const initial = [
      { name: "provider", value: "vsphere-prod" },
      { name: "phase", value: "Running" },
      { name: "class", value: "web-tier" },
    ];
    const [filters, setFilters] = React.useState(initial);
    return (
      <div className="flex flex-wrap items-center gap-2">
        {filters.map((f) => (
          <Chip key={f.name} name={f.name} onRemove={() => setFilters((prev) => prev.filter((p) => p.name !== f.name))}>
            {f.value}
          </Chip>
        ))}
        {filters.length === 0 ? (
          <span className="text-label text-muted">No filters. Showing all 24 VMs.</span>
        ) : (
          <Button size="sm" variant="ghost" onClick={() => setFilters([])}>
            Clear filters
          </Button>
        )}
      </div>
    );
  },
};
