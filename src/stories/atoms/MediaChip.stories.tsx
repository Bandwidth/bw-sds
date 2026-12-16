import type { Meta, StoryObj } from "@storybook/react";
import { MediaChip } from "primitives";

const meta: Meta<typeof MediaChip> = {
  component: MediaChip,
  title: "Atoms/Media Chip",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryMediaChip: StoryObj<typeof MediaChip> = {
  name: "Media Chip",
  args: { type: "audio", alias: "main-greeting", meta: "0:42 · WAV" },
  argTypes: {
    type: { control: { type: "select" }, options: ["audio", "document"] },
  },
  render: (args) => <MediaChip {...args} />,
};
