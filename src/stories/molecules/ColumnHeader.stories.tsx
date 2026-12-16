import type { Meta, StoryObj } from "@storybook/react";
import { ColumnHeader } from "compositions";
import { Flex } from "layout";

const meta: Meta<typeof ColumnHeader> = {
  component: ColumnHeader,
  title: "Molecules/Column Header",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryColumnHeader: StoryObj<typeof ColumnHeader> = {
  name: "Column Header",
  args: { sort: "unsorted", children: "Column header" },
  argTypes: {
    sort: {
      control: "select",
      options: ["unsorted", "ascending", "descending", "none"],
    },
  },
};

export const StoryColumnHeaderAll: StoryObj<typeof ColumnHeader> = {
  name: "Column Header (all sorts)",
  render: () => (
    <Flex gap="600">
      <ColumnHeader sort="unsorted">Column header</ColumnHeader>
      <ColumnHeader sort="ascending">Column header</ColumnHeader>
      <ColumnHeader sort="descending">Column header</ColumnHeader>
      <ColumnHeader sort="none">Column header</ColumnHeader>
    </Flex>
  ),
};
