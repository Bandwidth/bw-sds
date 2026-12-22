import type { Meta, StoryObj } from "@storybook/react";
import { FilterDropdown } from "compositions";
import { Flex } from "layout";
import { SelectItem } from "primitives";

const meta: Meta<typeof FilterDropdown> = {
  component: FilterDropdown,
  title: "Molecules/Filter Dropdown",
  parameters: { layout: "centered" },
};
export default meta;
type Story = StoryObj<typeof FilterDropdown>;

export const StoryFilterDropdown: Story = {
  name: "Filter Dropdown",
  args: { label: "Filter" },
  render: (args) => (
    <FilterDropdown {...args}>
      <SelectItem id="active">Active</SelectItem>
      <SelectItem id="pending">Pending</SelectItem>
      <SelectItem id="failed">Failed</SelectItem>
    </FilterDropdown>
  ),
};

export const StoryFilterDropdownStates: Story = {
  name: "Filter Dropdown (default and applied)",
  render: () => (
    <Flex gap="300">
      <FilterDropdown label="Filter">
        <SelectItem id="value">Value</SelectItem>
      </FilterDropdown>
      <FilterDropdown label="Filter" defaultSelectedKey="value">
        <SelectItem id="value">Value</SelectItem>
      </FilterDropdown>
    </Flex>
  ),
};
