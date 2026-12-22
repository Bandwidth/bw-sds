import type { Meta, StoryObj } from "@storybook/react";
import { ActionBar } from "compositions";
import { Button } from "primitives";

const meta: Meta<typeof ActionBar> = {
  component: ActionBar,
  title: "Molecules/Action Bar",
  parameters: { layout: "fullscreen" },
};
export default meta;

export const StoryActionBar: StoryObj<typeof ActionBar> = {
  name: "Action Bar",
  render: (args) => (
    <ActionBar
      {...args}
      start={<Button variant="neutral">Back</Button>}
      end={
        <>
          <Button variant="subtle">Save draft</Button>
          <Button variant="primary">Continue</Button>
        </>
      }
    />
  ),
};
