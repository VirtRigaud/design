import type { Meta, StoryObj } from "@storybook/react-vite";
import { CommandSample } from "./CommandSample.tsx";

const meta = {
  title: "Components/CommandSample",
  component: CommandSample,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "One command the reader runs, with a copy button: installing the chart, applying an example. Only the command is copied, never the prompt. Over plain http, where there is no clipboard, the command is selected for the reader to copy by hand. Use Terminal for a session with output or several commands, and inline code for a command inside a sentence.",
      },
    },
  },
  args: { command: "helm repo add virtrigaud https://virtrigaud.github.io/virtrigaud" },
} satisfies Meta<typeof CommandSample>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Kubectl: Story = {
  args: { command: "kubectl get virtualmachines -A" },
};

export const LongCommand: Story = {
  args: {
    command: "helm install virtrigaud virtrigaud/virtrigaud --version 0.4.2 -n virtrigaud-system --create-namespace",
    className: "max-w-xl",
  },
};

export const NoPrompt: Story = {
  args: { prompt: "", command: "ghcr.io/virtrigaud/virtrigaud/provider-libvirt:v0.4.2" },
};
