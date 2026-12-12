import type { Meta, StoryObj } from "@storybook/react-vite";
import { tones } from "../../tokens/index.ts";
import { Button } from "../Button/Button.tsx";
import { Alert } from "./Alert.tsx";

const meta = {
  title: "Components/Alert",
  component: Alert,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A message about the state of the page or of one resource: a provider that stopped answering, a migration that failed, a setting that was rejected. The tone's status shape sits beside a title and one sentence that says what went wrong and how to fix it. Warning and error tint the ground. Set `live` only for an alert the page adds in response to something. Use a Toast for a passing confirmation, and StatusBadge for a state in a list.",
      },
    },
  },
  args: {
    tone: "warning",
    title: "Provider libvirt-lab is not healthy",
    children:
      "The provider has not answered for 4 minutes. Check the SSH key in libvirt-creds and the host key in known_hosts.",
  },
  argTypes: { tone: { control: "select", options: tones } },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Tones: Story = {
  render: () => (
    <div className="grid max-w-xl gap-3">
      <Alert tone="ready" title="web-01 is running">
        vsphere-prod cloned ubuntu-24-template and reported 192.0.2.21.
      </Alert>
      <Alert tone="progress" title="Importing the disk">
        app-01 is being written to the default pool on libvirt-lab. The source VM stays in place until the target is
        Ready.
      </Alert>
      <Alert tone="idle" title="db-01 is stopped">
        spec.powerState is Off. Set it to On to start the VM.
      </Alert>
      <Alert tone="warning" title="Provider libvirt-lab is not healthy">
        The provider has not answered for 4 minutes. Check the SSH key in libvirt-creds and the host key in known_hosts.
      </Alert>
      <Alert tone="error" title="web-02 could not be created">
        VMImage ubuntu-24 has no libvirt source. Add spec.source.libvirt, or pick another provider.
      </Alert>
      <Alert tone="unknown" title="No status yet">
        The controller has not reconciled this VM. Check that the manager is running in virtrigaud-system.
      </Alert>
    </div>
  ),
};

export const WithAction: Story = {
  render: () => (
    <Alert
      tone="error"
      title="Migration failed while Exporting"
      className="max-w-xl"
      action={
        <Button size="sm" variant="secondary">
          View events
        </Button>
      }
    >
      The staging bucket refused the upload. Check the credentials Secret named in spec.storage.s3.
    </Alert>
  ),
};

export const TitleOnly: Story = {
  args: { tone: "ready", title: "Snapshot before-upgrade is Ready", children: undefined },
};
