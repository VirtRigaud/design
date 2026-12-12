import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button.tsx";
import { DescriptionList } from "../DescriptionList/DescriptionList.tsx";
import { Field } from "../Field/Field.tsx";
import { Input } from "../Input/Input.tsx";
import { ConfirmDialog } from "./ConfirmDialog.tsx";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./Dialog.tsx";

const meta = {
  title: "Components/Dialog",
  component: Dialog,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A modal for a short task that must finish before the viewer goes on: creating a VM, naming a snapshot. Focus moves into it and is held there; Escape closes it. Use ConfirmDialog before an action that is hard to undo, such as Delete VM or reverting to a snapshot. Do not use a dialog for content the viewer needs to compare with the page behind it.",
      },
    },
  },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Take snapshot</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Take a snapshot of app-01</DialogTitle>
          <DialogDescription>
            VirtRigaud creates a VMSnapshot, and the provider takes the snapshot on its own hypervisor.
          </DialogDescription>
        </DialogHeader>
        <Field id="dlg-name" label="Name" hint="Lowercase letters, digits and dashes.">
          <Input variant="mono" defaultValue="before-upgrade" />
        </Field>
        <Field id="dlg-desc" label="Description">
          <Input placeholder="Why this snapshot exists" />
        </Field>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button>Take snapshot</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

export const Confirm: Story = {
  render: function Render() {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <Button variant="danger" onClick={() => setOpen(true)}>
          Delete VM
        </Button>
        <ConfirmDialog
          open={open}
          onOpenChange={setOpen}
          destructive
          title="Delete app-01?"
          description="libvirt-lab powers the VM off and deletes it with its disks. This cannot be undone."
          confirmLabel="Delete VM"
          onConfirm={() => {}}
        >
          <DescriptionList
            items={[
              { term: "Provider", value: "libvirt-lab" },
              { term: "Snapshots", value: "before-upgrade" },
            ]}
          />
        </ConfirmDialog>
      </>
    );
  },
};

export const ConfirmLoading: Story = {
  render: function Render() {
    const [open, setOpen] = React.useState(false);
    const [loading, setLoading] = React.useState(false);
    return (
      <>
        <Button variant="danger" onClick={() => setOpen(true)}>
          Delete VM
        </Button>
        <ConfirmDialog
          open={open}
          onOpenChange={setOpen}
          destructive
          loading={loading}
          title="Delete app-01?"
          description="libvirt-lab powers the VM off and deletes it with its disks. This cannot be undone."
          confirmLabel={loading ? "Deleting VM" : "Delete VM"}
          onConfirm={() => {
            setLoading(true);
            setTimeout(() => {
              setLoading(false);
              setOpen(false);
            }, 1500);
          }}
        />
      </>
    );
  },
};
