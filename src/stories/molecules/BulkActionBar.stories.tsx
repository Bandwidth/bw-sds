import type { Meta, StoryObj } from "@storybook/react";
import { BulkActionBar } from "compositions";
import { Button } from "primitives";

const meta: Meta<typeof BulkActionBar> = {
  component: BulkActionBar,
  title: "Molecules/Bulk Action Bar",
  parameters: { layout: "padded" },
};
export default meta;

export const StoryBulkActionBar: StoryObj<typeof BulkActionBar> = {
  name: "Bulk Action Bar",
  args: { count: "Selected count", onClear: () => {} },
  render: (args) => (
    <BulkActionBar {...args}>
      <Button variant="neutral" size="small">
        Bulk action
      </Button>
      <Button variant="neutral" size="small">
        Bulk action
      </Button>
    </BulkActionBar>
  ),
};
