import type { Meta, StoryObj } from "@storybook/react";
import { DropZone } from "compositions";
import { Button } from "primitives";
import { FileTrigger } from "react-aria-components";

const meta: Meta<typeof DropZone> = {
  component: DropZone,
  title: "Molecules/Drop Zone",
  parameters: { layout: "padded" },
  decorators: [
    (Story) => <div style={{ maxWidth: 600, width: "100%" }}>{Story()}</div>,
  ],
};
export default meta;
type Story = StoryObj<typeof DropZone>;

export const StoryDropZoneUpload: Story = {
  name: "Drop Zone (upload)",
  render: (args) => (
    <DropZone {...args}>
      Drop files here, or
      <FileTrigger>
        <Button variant="neutral" size="small">
          Choose files
        </Button>
      </FileTrigger>
    </DropZone>
  ),
};

export const StoryDropZoneWidget: Story = {
  name: "Drop Zone (widget)",
  render: (args) => (
    <DropZone {...args}>Drop a widget here, or Add widget</DropZone>
  ),
};
