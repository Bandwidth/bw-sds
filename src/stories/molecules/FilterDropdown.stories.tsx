import type { Meta, StoryObj } from "@storybook/react";
import { FilterDropdown } from "compositions";
import { Flex } from "layout";

const meta: Meta<typeof FilterDropdown> = {
  component: FilterDropdown,
  title: "Molecules/Filter Dropdown",
  parameters: { layout: "centered" },
};
export default meta;
type Story = StoryObj<typeof FilterDropdown>;

export const StoryFilterDropdown: Story = {
  name: "Filter Dropdown",
  render: (args) => (
    <FilterDropdown
      {...args}
      options={[
        { label: "Active", value: "active" },
        { label: "Pending", value: "pending" },
        { label: "Failed", value: "failed" },
      ]}
    />
  ),
};

export const StoryFilterDropdownStates: Story = {
  name: "Filter Dropdown (default and applied)",
  render: () => (
    <Flex gap="300">
      <FilterDropdown
        label="Filter"
        options={[{ label: "Value", value: "value" }]}
      />
      <FilterDropdown
        label="Filter"
        defaultSelectedKey="value"
        options={[{ label: "Value", value: "value" }]}
      />
    </Flex>
  ),
};
