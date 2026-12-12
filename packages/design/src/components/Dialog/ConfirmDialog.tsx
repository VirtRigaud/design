import * as React from "react";
import { Button } from "../Button/Button.tsx";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./Dialog.tsx";

export interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The question, naming the action and its object: "Release app-01?". */
  title: React.ReactNode;
  /** What happens if the viewer confirms, in one or two sentences. */
  description: React.ReactNode;
  /** The confirm button's label. Name the action ("Delete VM"), never "OK". */
  confirmLabel: string;
  cancelLabel?: string;
  /** The danger button, for actions that power off, release or delete. */
  destructive?: boolean;
  /** Keeps the dialog open with both buttons disabled while the action runs. */
  loading?: boolean;
  onConfirm: () => void;
  /** Anything more the viewer needs to see before confirming: the affected VM, a DescriptionList. */
  children?: React.ReactNode;
}

/**
 * A question before an action that is hard to undo, such as deleting a VM
 * or reverting to a snapshot. Focus starts on Cancel, so Enter alone never confirms.
 * With `loading` unset the dialog closes as soon as the viewer confirms; with
 * it set, the caller closes it when the action is done.
 */
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  destructive = false,
  loading,
  onConfirm,
  children,
}: ConfirmDialogProps) {
  const cancelRef = React.useRef<HTMLButtonElement>(null);
  const managed = loading !== undefined;
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        // Escape and the overlay must not close the dialog while the action runs.
        if (!loading) onOpenChange(next);
      }}
    >
      <DialogContent
        role="alertdialog"
        hideClose
        className="max-w-md"
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          cancelRef.current?.focus();
        }}
      >
        <DialogHeader className="pr-0">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {children}
        <DialogFooter>
          <Button ref={cancelRef} variant="secondary" disabled={loading} onClick={() => onOpenChange(false)}>
            {cancelLabel}
          </Button>
          <Button
            variant={destructive ? "danger" : "primary"}
            disabled={loading}
            aria-busy={loading || undefined}
            onClick={() => {
              onConfirm();
              if (!managed) onOpenChange(false);
            }}
          >
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
