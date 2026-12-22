import type { Meta, StoryObj } from "@storybook/react";
import { FilterBar, FilterDropdown } from "compositions";
import { Flex } from "layout";
import { Search, TagKeyValue, TextLink, TextSmall } from "primitives";
import { useState } from "react";

/**
 * Organism. The filter band above a table, card grid or chart.
 *
 * `builder` (default) shows a Filters button, the applied filters as chips
 * and a clear link; the button opens the Filter Panel. `quick` shows a search
 * plus filter dropdowns, and the row wraps when they do not fit.
 */
const meta: Meta<typeof FilterBar> = {
  component: FilterBar,
  title: "Organisms/Filter Bar",
  parameters: { layout: "padded" },
};
export default meta;

type StoryArgs = {
  mode: "builder" | "quick";
  appliedFiltersVisible: boolean;
};

const initialFilters = ["column one", "column two"];

function QuickFilters() {
  return (
    <>
      <Search aria-label="Search" placeholder="Value" />
      {["one", "two", "three"].map((key) => (
        <FilterDropdown
          key={key}
          label="Filter"
          options={[
            { label: "Option A", value: "a" },
            { label: "Option B", value: "b" },
          ]}
        />
      ))}
      <TextLink href="#">Switch to filter builder</TextLink>
    </>
  );
}

function FilterBarExample({ mode, appliedFiltersVisible }: StoryArgs) {
  const [filters, setFilters] = useState(initialFilters);
  const [opened, setOpened] = useState(0);
  const chips =
    appliedFiltersVisible && filters.length > 0
      ? filters.map((column) => (
          <TagKeyValue
            key={column}
            tagKey={column}
            value="value"
            onRemove={() => setFilters(filters.filter((f) => f !== column))}
          />
        ))
      : undefined;
  return (
    <Flex direction="column" gap="400">
      <FilterBar
        mode={mode}
        appliedFilters={chips}
        onOpenFilters={() => setOpened(opened + 1)}
        onClear={() => setFilters([])}
      >
        <QuickFilters />
      </FilterBar>
      {mode === "builder" && (
        <TextSmall>
          The Filters button opens the Filter Panel. Pressed {opened} times.
        </TextSmall>
      )}
    </Flex>
  );
}

export const StoryFilterBar: StoryObj<StoryArgs> = {
  name: "Filter Bar",
  args: { mode: "builder", appliedFiltersVisible: true },
  argTypes: {
    mode: { control: "select", options: ["builder", "quick"] },
    appliedFiltersVisible: { control: "boolean" },
  },
  render: (args) => <FilterBarExample {...args} />,
};

export const StoryFilterBarAll: StoryObj<typeof FilterBar> = {
  name: "Filter Bar (all modes)",
  render: () => (
    <Flex direction="column" gap="1200">
      <FilterBarExample mode="builder" appliedFiltersVisible />
      <FilterBarExample mode="builder" appliedFiltersVisible={false} />
      <FilterBarExample mode="quick" appliedFiltersVisible={false} />
      <FilterBarExample mode="quick" appliedFiltersVisible />
    </Flex>
  ),
};
