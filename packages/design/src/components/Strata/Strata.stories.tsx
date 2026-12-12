import type { Meta, StoryObj } from "@storybook/react-vite";
import { StrataBar, StrataField, Strata } from "./Strata.tsx";

const meta = {
  title: "Patterns/Strata",
  component: Strata,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The brand's one pattern, cut from the slabs of the mark. Strata is the stack itself, which can be laid once or loop as a loader (a named status, still under reduced motion). StrataField is a seeded cut through layered rock for hero and section backgrounds: folded layers grow from one edge and break off toward the copy; it is decorative. StrataBar is one folded layer as a progress bar, one facet per step. Beside a status word use StatusShape, and for a capacity reading use Gauge.",
      },
    },
  },
  args: { count: 3, palette: "theme", motion: "none", size: 64 },
  argTypes: {
    palette: { control: "inline-radio", options: ["theme", "quiet"] },
    motion: { control: "inline-radio", options: ["none", "drop", "cycle"] },
    count: { control: { type: "range", min: 1, max: 7, step: 1 } },
  },
} satisfies Meta<typeof Strata>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Palettes: Story = {
  render: () => (
    <div className="flex flex-wrap items-end gap-10">
      <Strata size={96} />
      <Strata size={96} palette="quiet" />
      <div data-theme="dark" className="rounded-base bg-deep p-6">
        <Strata size={96} />
      </div>
      <Strata size={96} count={5} />
    </div>
  ),
};

export const LaidOnce: Story = {
  args: { motion: "drop", size: 120 },
  parameters: { docs: { description: { story: "Slabs land bottom first, once. Re-render to replay." } } },
};

export const Loader: Story = {
  render: () => (
    <div className="flex items-center gap-3 text-label text-sub">
      <Strata motion="cycle" size={28} label="Provisioning app-01" />
      Provisioning app-01
    </div>
  ),
};

export const Field: Story = {
  render: () => (
    <div className="relative h-80 overflow-hidden rounded-base border border-line bg-bg">
      <StrataField className="absolute inset-0" density={0.6} />
      <div className="relative max-w-sm p-8">
        <p className="m-0 font-mono text-overline uppercase text-muted">Kubernetes · virtual machines</p>
        <p className="m-0 mt-2 text-h3 text-ink">Solid ground, then layers, then the peak.</p>
      </div>
    </div>
  ),
};

export const FieldFades: Story = {
  render: () => (
    <div className="grid gap-4 sm:grid-cols-2">
      {(["right", "left", "top", "bottom"] as const).map((fade) => (
        <div key={fade} className="relative h-48 overflow-hidden rounded-base border border-line bg-bg">
          <StrataField fade={fade} seed={4} size={96} className="absolute inset-0" />
          <span className="relative m-3 inline-block rounded-sm bg-surface px-2 py-1 font-mono text-overline text-sub">
            fade=&quot;{fade}&quot;
          </span>
        </div>
      ))}
    </div>
  ),
};

export const Bar: Story = {
  render: () => (
    <div className="grid max-w-md gap-6">
      <div className="grid gap-2">
        <span className="text-label text-ink">app-01 · Importing</span>
        <StrataBar total={6} done={3} aria-label="Migrating app-01" valueText="Importing, step 4 of 6" />
      </div>
      <div className="grid gap-2">
        <span className="text-label text-ink">db-01 · Failed while Exporting</span>
        <StrataBar total={6} done={1} failed aria-label="Migrating db-01" />
      </div>
      <div className="grid gap-2">
        <span className="text-label text-ink">Batch of eight VMs · 6 Ready</span>
        <StrataBar total={8} done={6} size={28} aria-label="Batch migration" />
      </div>
    </div>
  ),
};
