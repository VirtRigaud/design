import type { Meta, StoryObj } from "@storybook/react-vite";
import { AnnouncementBar } from "./AnnouncementBar.tsx";

const meta = {
  title: "Patterns/AnnouncementBar",
  component: AnnouncementBar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A one-line strip above the site header for a release or a security notice, on the deep ground in both themes. One sentence and one link; keep it for news that matters to every visitor, and take it down when it is old.",
      },
    },
  },
  args: {
    tag: "v0.4.3",
    children: "VirtRigaud moved to github.com/VirtRigaud, and images publish from ghcr.io/virtrigaud.",
    action: <a href="#release">Read the release notes</a>,
  },
} satisfies Meta<typeof AnnouncementBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NoTag: Story = { args: { tag: undefined } };
