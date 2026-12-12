import type { Meta, StoryObj } from "@storybook/react-vite";
import { Terminal } from "../Terminal/Terminal.tsx";
import { Slide } from "./Slide.tsx";

const meta = {
  title: "Patterns/Slide",
  component: Slide,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A talk slide laid out at 1920×1080 and scaled to its container: overline, title, body and a footer with the mark and the slide number. It forces a theme so the deck looks the same on every screen, and keeps speaker notes for assistive technology. Use it for talk decks and recorded demos, not for site pages.",
      },
    },
  },
  args: {
    overline: "VirtRigaud",
    title: "One API for the hypervisors you already run",
    footer: "Cloud Native meetup",
    number: 1,
    theme: "light",
    strata: true,
  },
  argTypes: { theme: { control: "inline-radio", options: ["light", "dark"] } },
} satisfies Meta<typeof Slide>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Dark: Story = { args: { theme: "dark" } };

export const Content: Story = {
  args: {
    overline: "How it migrates",
    title: "Four steps, one resource",
    number: 4,
    strata: false,
    notes: "Walk through the phases on app-01, then show the target VM running.",
    children: (
      <>
        <p className="m-0 max-w-[1200px]">
          A VMMigration exports the disk, stages it on S3 or NFS, imports it and creates the target VM. The source VM
          stays until you delete it.
        </p>
        <ol className="m-0 grid grid-cols-4 gap-6 p-0 font-mono text-[32px] text-ink [list-style:none]">
          <li>01 Validating</li>
          <li>02 Exporting</li>
          <li className="text-link">03 Importing</li>
          <li className="text-muted">04 Creating</li>
        </ol>
      </>
    ),
  },
};

export const Demo: Story = {
  args: {
    overline: "Demo",
    title: "Two providers, one command",
    number: 7,
    strata: false,
    children: (
      <Terminal
        title="default"
        className="text-[28px]"
        lines={[
          "$ kubectl get virtualmachines -n default",
          "NAME     PHASE          PROVIDER",
          "web-02   Running        vsphere-prod",
          "app-01   Provisioning   libvirt-lab",
        ]}
      />
    ),
  },
};
