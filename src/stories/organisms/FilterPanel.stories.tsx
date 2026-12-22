import type { Meta, StoryObj } from "@storybook/react";
import {
  FilterBar,
  FilterDropdown,
  FilterPanel,
  FilterRule,
} from "compositions";
import { TagKeyValue } from "primitives";
import { useState } from "react";

/**
 * Organism. The filter builder: a side panel that slides in from the left
 * when the Filters button of a Filter Bar (builder mode) is pressed. Each
 * rule picks a column, a condition and a value.
 *
 * Follows a draft: the Figma component is still named "Filter panel (Claude
 * draft, 2026-12-16)".
 */
const meta: Meta<typeof FilterPanel> = {
  component: FilterPanel,
  title: "Organisms/Filter Panel",
  parameters: { layout: "padded" },
};
export default meta;

function Rule({ label }: { label?: string }) {
  return (
    <FilterRule
      label={label}
      column={
        <FilterDropdown
          label="Column"
          options={[
            { label: "Column A", value: "a" },
            { label: "Column B", value: "b" },
          ]}
        />
      }
      condition={
        <FilterDropdown
          label="Condition"
          options={[
            { label: "is", value: "is" },
            { label: "is not", value: "is-not" },
          ]}
        />
      }
      value={
        <FilterDropdown
          label="Value"
          options={[
            { label: "Value A", value: "a" },
            { label: "Value B", value: "b" },
          ]}
        />
      }
    />
  );
}

export const StoryFilterPanel: StoryObj<{ isApplyDisabled: boolean }> = {
  name: "Filter Panel",
  args: { isApplyDisabled: true },
  render: ({ isApplyDisabled }) => (
    <div style={{ display: "flex", height: "45rem" }}>
      <FilterPanel
        isApplyDisabled={isApplyDisabled}
        onAddFilter={() => {}}
        onAddGroup={() => {}}
        onSwitchToQuick={() => {}}
        onApply={() => {}}
      >
        <Rule />
      </FilterPanel>
    </div>
  ),
};

function FilterPanelWithBar() {
  const [isOpen, setOpen] = useState(false);
  const [rules, setRules] = useState(1);
  const [applied, setApplied] = useState(0);
  return (
    <>
      <FilterBar
        isFiltersOpen={isOpen}
        onOpenFilters={() => setOpen(true)}
        onClear={() => setApplied(0)}
        appliedFilters={
          applied > 0
            ? Array.from({ length: applied }, (_, index) => (
                <TagKeyValue key={index} tagKey="column" value="value" />
              ))
            : undefined
        }
      />
      <FilterPanel
        isOpen={isOpen}
        onOpenChange={setOpen}
        isApplyDisabled={rules === applied}
        onAddFilter={() => setRules(rules + 1)}
        onSwitchToQuick={() => setOpen(false)}
        onApply={() => {
          setApplied(rules);
          setOpen(false);
        }}
      >
        {Array.from({ length: rules }, (_, index) => (
          <Rule key={index} label={index === 0 ? "Where" : "And"} />
        ))}
      </FilterPanel>
    </>
  );
}

export const StoryFilterPanelWithBar: StoryObj<typeof FilterPanel> = {
  name: "Filter Panel (opened from the Filter Bar)",
  render: () => <FilterPanelWithBar />,
};
