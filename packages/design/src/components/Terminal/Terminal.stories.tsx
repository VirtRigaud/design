import type { Meta, StoryObj } from "@storybook/react-vite";
import { Terminal, TerminalComment, TerminalPrompt } from "./Terminal.tsx";

const meta = {
  title: "Components/Terminal",
  component: Terminal,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          'A terminal block on the code ground, which stays dark in both themes: a title bar, commands after a prompt in the key colour, comments in the muted code ink. Lines starting with "$ " are commands and "# " comments. Use it for a command and its output in docs and on the site; for a one-line command to copy, use CommandSample.',
      },
    },
  },
  args: {
    title: "kubectl",
    lines: [
      "# Every VM in the namespace, whatever runs it",
      "$ kubectl get virtualmachines -n default",
      "NAME     PHASE          PROVIDER       CLASS      IPS",
      "web-01   Running        vsphere-prod   web-tier   192.0.2.11",
      "web-02   Running        pve-lab        web-tier   192.0.2.12",
      "db-01    Stopped        vsphere-prod   small",
      "app-01   Provisioning   libvirt-lab    web-tier",
    ],
  },
} satisfies Meta<typeof Terminal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Install: Story = {
  args: {
    title: "install",
    lines: [
      "# Add the chart repository, then install the manager",
      "$ helm repo add virtrigaud https://virtrigaud.github.io/virtrigaud",
      "$ helm install virtrigaud virtrigaud/virtrigaud --version 0.4.2 -n virtrigaud-system --create-namespace",
      "$ kubectl get pods -n virtrigaud-system",
    ],
  },
};

export const NoTitle: Story = { args: { title: null } };

export const Children: Story = {
  render: () => (
    <Terminal title="vm" aria-label="The VM's addresses">
      <TerminalComment># The provider reports addresses once the guest has them</TerminalComment>
      {"\n"}
      <TerminalPrompt />
      kubectl get virtualmachine app-01 -o jsonpath=&apos;{"{.status.ips}"}&apos;
      {"\n"}[&quot;192.0.2.21&quot;]
    </Terminal>
  ),
};
