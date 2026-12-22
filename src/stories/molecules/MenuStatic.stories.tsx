import type { Meta, StoryObj } from "@storybook/react";
import { IconStar } from "icons";
import {
  Menu,
  MenuDescription,
  MenuItem,
  MenuLabel,
  MenuSeparator,
  MenuShortcut,
} from "primitives";

/**
 * Molecule. The composed menu as Figma shows it: open, without the button
 * that triggers it. The other story of this group opens the same menu from a
 * `MenuButton`. The parts are under Atoms/Menu.
 */
const meta: Meta<typeof Menu> = {
  component: Menu,
  title: "Molecules/Menu",
  parameters: { layout: "centered" },
};
export default meta;

const items = ["Menu Label 1", "Menu Label 2", "Menu Label 3"];
const moreItems = ["Menu Label 4", "Menu Label 5"];

function Item({ label }: { label: string }) {
  return (
    <MenuItem textValue={label}>
      <IconStar />
      <MenuLabel>{label}</MenuLabel>
      <MenuShortcut>⇧A</MenuShortcut>
      <MenuDescription>Menu description.</MenuDescription>
    </MenuItem>
  );
}

export const StoryMenuStatic: StoryObj<typeof Menu> = {
  name: "Menu (open)",
  render: () => (
    <Menu aria-label="Actions" style={{ width: 300 }}>
      {items.map((label) => (
        <Item key={label} label={label} />
      ))}
      <MenuSeparator />
      {moreItems.map((label) => (
        <Item key={label} label={label} />
      ))}
    </Menu>
  ),
};
