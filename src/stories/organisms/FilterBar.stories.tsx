import type { Meta, StoryObj } from "@storybook/react";
import { FilterBar, FilterDropdown } from "compositions";
import { ListBoxItem, Search, Tag } from "primitives";

/**
 * Organism. Composed of molecules and atoms: `FilterDropdown`, `Search`,
 * `TagKeyValue` chips and `Link`/`Button` for the actions. The default mode
 * is a Filters button that opens a `FilterPanel` sliding in from the left, with
 * a generic filter builder (Where column, condition, value). The quick mode is
 * the Search plus filter dropdowns layout. A link in each mode switches to the
 * other. Condition options and "+ New group" are placeholder guesses.
 */
const meta: Meta<typeof FilterBar> = {
  component: FilterBar,
  title: "Organisms/Filter Bar",
  parameters: { layout: "padded" },
  argTypes: {
    defaultMode: { control: "inline-radio", options: ["builder", "quick"] },
  },
};
export default meta;

export const StoryFilterBar: StoryObj<typeof FilterBar> = {
  name: "Filter Bar (builder, default)",
  render: (args) => <FilterBar {...args} />,
};

export const StoryFilterBarPanelOpen: StoryObj<typeof FilterBar> = {
  name: "Filter Bar (panel open)",
  args: { defaultOpen: true },
  render: (args) => <FilterBar {...args} />,
};

export const StoryFilterBarQuick: StoryObj<typeof FilterBar> = {
  name: "Filter Bar (quick filters)",
  args: { defaultMode: "quick" },
  render: (args) => (
    <FilterBar
      {...args}
      appliedFilters={
        <Tag scheme="neutral" variant="secondary" onRemove={() => {}}>
          Filter: value
        </Tag>
      }
    >
      <Search aria-label="Search" placeholder="Search" />
      <FilterDropdown label="Filter one">
        <ListBoxItem id="a">Option A</ListBoxItem>
        <ListBoxItem id="b">Option B</ListBoxItem>
      </FilterDropdown>
      <FilterDropdown label="Filter two">
        <ListBoxItem id="a">Option A</ListBoxItem>
        <ListBoxItem id="b">Option B</ListBoxItem>
      </FilterDropdown>
    </FilterBar>
  ),
};
