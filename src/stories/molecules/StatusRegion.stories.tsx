import type { Meta, StoryObj } from "@storybook/react";
import { StatusRegion } from "compositions";
import { ProgressBar, StatusBadge, TextLink } from "primitives";

const meta: Meta<typeof StatusRegion> = {
  component: StatusRegion,
  title: "Molecules/Status Region",
  parameters: { layout: "padded" },
};
export default meta;

export const StoryStatusRegion: StoryObj<typeof StatusRegion> = {
  name: "Status Region",
  render: (args) => (
    <StatusRegion
      {...args}
      status={<StatusBadge status="pending" />}
      action={<TextLink href="#">View history</TextLink>}
    >
      <ProgressBar
        aria-label="Progress"
        value={40}
        status="Status or time estimate"
      />
    </StatusRegion>
  ),
};
