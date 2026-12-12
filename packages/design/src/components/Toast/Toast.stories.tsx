import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button.tsx";
import { toast } from "./toast.ts";
import { Toaster } from "./Toast.tsx";

const meta = {
  title: "Components/Toast",
  component: Toaster,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A short confirmation that an action went through: a snapshot taken, a VM started. Mount one Toaster near the app root and call `toast(message, tone)` from anywhere. The message is one finished sentence; it leaves after a few seconds, and stays while the pointer or focus is on it. An error toast interrupts a screen reader. Use an Alert, not a toast, for anything the viewer has to act on, because a toast goes away.",
      },
    },
  },
  args: { duration: 5000 },
} satisfies Meta<typeof Toaster>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-3">
      <Button variant="secondary" onClick={() => toast("web-01 is running")}>
        Ready
      </Button>
      <Button variant="secondary" onClick={() => toast("Manifest copied", "accent")}>
        Copied
      </Button>
      <Button variant="secondary" onClick={() => toast("Migration of app-01 started", "progress")}>
        Progress
      </Button>
      <Button variant="secondary" onClick={() => toast("libvirt-lab is answering slowly", "warning")}>
        Warning
      </Button>
      <Button variant="secondary" onClick={() => toast("Could not reach https://vcenter.example.com", "error")}>
        Error
      </Button>
      <Toaster {...args} />
    </div>
  ),
};
