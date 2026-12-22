import type { Meta, StoryObj } from "@storybook/react";
import { IconStar } from "icons";
import {
  Menu,
  MenuDescription,
  MenuHeader,
  MenuHeading,
  MenuItem,
  MenuLabel,
  MenuSeparator,
  MenuShortcut,
  TextSmall,
  TextStrong,
} from "primitives";

/**
 * Atoms. The parts a menu is built from: header, section heading, separator,
 * keyboard shortcut and item. The composed menu is under Molecules/Menu.
 *
 * `MenuItem` needs a surrounding `Menu`, so the item stories render one.
 */
const meta: Meta<typeof MenuItem> = {
  component: MenuItem,
  title: "Atoms/Menu",
  parameters: { layout: "centered" },
};
export default meta;

const frame = { width: 300 };

export const StoryMenuHeader: StoryObj<typeof MenuHeader> = {
  name: "Menu Header",
  render: () => (
    <div style={frame}>
      <MenuHeader>
        <TextSmall>Subheading</TextSmall>
        <TextStrong>Heading</TextStrong>
      </MenuHeader>
    </div>
  ),
};

export const StoryMenuHeading: StoryObj<typeof MenuHeading> = {
  name: "Menu Heading",
  args: { children: "Heading" },
  render: (args) => (
    <div style={frame}>
      <MenuHeading {...args} />
    </div>
  ),
};

export const StoryMenuSeparator: StoryObj<typeof MenuSeparator> = {
  name: "Menu Separator",
  render: () => (
    <div style={frame}>
      <MenuSeparator />
    </div>
  ),
};

export const StoryMenuShortcut: StoryObj<typeof MenuShortcut> = {
  name: "Menu Shortcut",
  args: { children: "⇧A" },
  render: (args) => <MenuShortcut {...args} />,
};

type MenuItemStoryArgs = {
  label: string;
  description: string;
  hasDescription: boolean;
  hasIcon: boolean;
  hasShortcut: boolean;
  isDisabled: boolean;
};

export const StoryMenuItem: StoryObj<MenuItemStoryArgs> = {
  name: "Menu Item",
  args: {
    label: "Menu Label",
    description: "Menu description.",
    hasDescription: true,
    hasIcon: true,
    hasShortcut: true,
    isDisabled: false,
  },
  argTypes: {
    hasDescription: { control: "boolean" },
    hasIcon: { control: "boolean" },
    hasShortcut: { control: "boolean" },
    isDisabled: { control: "boolean" },
  },
  render: ({
    label,
    description,
    hasDescription,
    hasIcon,
    hasShortcut,
    isDisabled,
  }) => (
    <Menu aria-label="Menu item" style={frame}>
      <MenuItem isDisabled={isDisabled} textValue={label}>
        {hasIcon && <IconStar />}
        <MenuLabel>{label}</MenuLabel>
        {hasShortcut && <MenuShortcut>⇧A</MenuShortcut>}
        {hasDescription && <MenuDescription>{description}</MenuDescription>}
      </MenuItem>
    </Menu>
  ),
};

export const StoryMenuItemStates: StoryObj<typeof MenuItem> = {
  name: "Menu Item (all states)",
  render: () => (
    <Menu aria-label="Menu item states" style={frame}>
      <MenuItem textValue="Default">
        <IconStar />
        <MenuLabel>Default</MenuLabel>
        <MenuShortcut>⇧A</MenuShortcut>
        <MenuDescription>Hover or focus an item to see Hover.</MenuDescription>
      </MenuItem>
      <MenuItem textValue="Disabled" isDisabled>
        <IconStar />
        <MenuLabel>Disabled</MenuLabel>
        <MenuShortcut>⇧B</MenuShortcut>
        <MenuDescription>Menu description.</MenuDescription>
      </MenuItem>
      <MenuItem textValue="Label only">
        <MenuLabel>Label only</MenuLabel>
      </MenuItem>
    </Menu>
  ),
};
