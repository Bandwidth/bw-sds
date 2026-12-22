import type { Meta, StoryObj } from "@storybook/react";
import { PageHeader } from "compositions";
import { Button } from "primitives";

const meta: Meta<typeof PageHeader> = {
  component: PageHeader,
  title: "Molecules/Page Header",
  parameters: { layout: "padded" },
};
export default meta;
type Story = StoryObj<typeof PageHeader>;

export const StoryPageHeader: Story = {
  name: "Page Header",
  args: { title: "Page title", subtitle: "Supporting text" },
  render: (args) => (
    <PageHeader
      {...args}
      actions={
        <>
          <Button variant="neutral">Secondary action</Button>
          <Button variant="primary">Primary action</Button>
        </>
      }
    />
  ),
};

export const StoryPageHeaderTitleOnly: Story = {
  name: "Page Header (title only)",
  args: { title: "Page title" },
};
