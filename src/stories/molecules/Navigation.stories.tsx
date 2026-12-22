import type { Meta, StoryObj } from "@storybook/react";
import { IconStar } from "icons";
import { Navigation, NavigationButton, NavigationPill } from "primitives";
import { useState } from "react";

/**
 * Molecules. A list of navigation buttons or pills in a `Navigation`, in a
 * row or a column. Figma calls them "Navigation Button List" and
 * "Navigation Pill List". The single button and pill are under
 * Atoms/Navigation.
 */
const meta: Meta<typeof Navigation> = {
  component: Navigation,
  title: "Molecules/Navigation",
  parameters: { layout: "centered" },
  args: { direction: "row" },
  argTypes: {
    direction: { control: "inline-radio", options: ["row", "column"] },
  },
};
export default meta;

const items = ["Item 1", "Item 2", "Item 3", "Item 4", "Item 5"];

export const StoryNavigationButtonList: StoryObj<typeof Navigation> = {
  name: "Navigation Button List",
  render: (args) => {
    const [current, setCurrent] = useState(items[0]);
    return (
      <Navigation aria-label="Sections" {...args}>
        {items.map((item) => (
          <NavigationButton
            key={item}
            icon={<IconStar size="24" />}
            // A row of buttons stacks icon over label. A column puts them
            // side by side.
            direction={args.direction === "column" ? "row" : "column"}
            size="small"
            isSelected={current === item}
            onPress={() => setCurrent(item)}
          >
            {item}
          </NavigationButton>
        ))}
      </Navigation>
    );
  },
};

export const StoryNavigationPillList: StoryObj<typeof Navigation> = {
  name: "Navigation Pill List",
  render: (args) => {
    const [current, setCurrent] = useState(items[0]);
    return (
      <Navigation aria-label="Pages" {...args}>
        {items.map((item) => (
          <NavigationPill
            key={item}
            isSelected={current === item}
            onPress={() => setCurrent(item)}
          >
            {item}
          </NavigationPill>
        ))}
      </Navigation>
    );
  },
};

export const StoryNavigationListDirections: StoryObj<typeof Navigation> = {
  name: "Navigation lists (all directions)",
  argTypes: { direction: { control: false } },
  render: () => (
    <div style={{ display: "flex", gap: 48, alignItems: "flex-start" }}>
      {(["row", "column"] as const).map((direction) => (
        <div
          key={direction}
          style={{ display: "flex", flexDirection: "column", gap: 24 }}
        >
          <Navigation
            aria-label={`Buttons, ${direction}`}
            direction={direction}
          >
            {items.slice(0, 3).map((item, index) => (
              <NavigationButton
                key={item}
                icon={<IconStar size="24" />}
                direction={direction === "column" ? "row" : "column"}
                size="small"
                isSelected={index === 0}
              >
                {item}
              </NavigationButton>
            ))}
          </Navigation>
          <Navigation aria-label={`Pills, ${direction}`} direction={direction}>
            {items.slice(0, 3).map((item, index) => (
              <NavigationPill key={item} isSelected={index === 0}>
                {item}
              </NavigationPill>
            ))}
          </Navigation>
        </div>
      ))}
    </div>
  ),
};
