import type { Meta, StoryObj } from "@storybook/react";
import { AppSuite, TopNav, type NavItem } from "compositions";
import {
  IconStar,
  IconTrendingUp,
  IconUser,
  IconUserCheck,
  IconYoutube,
} from "icons";
import { Avatar, Search, SelectField, SelectItem } from "primitives";

/**
 * Organism. The bar across the top of every page: the logo and the account
 * select at the start, the global search in the middle, and the signed-in
 * user and the app suite switcher at the end. It fills the `topNav` slot of a
 * template.
 */
const meta: Meta<typeof TopNav> = {
  component: TopNav,
  title: "Organisms/Top Nav",
  parameters: { layout: "fullscreen" },
};
export default meta;

const apps: NavItem[] = [
  { label: "Provisioning", to: "#provisioning", icon: <IconStar size="24" /> },
  { label: "Insights", to: "#insights", icon: <IconTrendingUp size="24" /> },
  {
    label: "Visual Builder",
    to: "#visual-builder",
    icon: <IconYoutube size="24" />,
  },
  { label: "Label", to: "#label", icon: <IconStar size="24" /> },
  { label: "Admin", to: "#admin", icon: <IconUser size="24" /> },
  { label: "BW Admin", to: "#bw-admin", icon: <IconUserCheck size="24" /> },
];

type StoryArgs = { hasAccount: boolean; hasSearch: boolean; hasItems: boolean };

/** Figma draws no navigation items in the top nav; `items` is Alloy's prop. */
const items: NavItem[] = [
  { label: "Numbers", to: "#numbers", isSelected: true },
  { label: "Orders", to: "#orders" },
  { label: "Reports", to: "#reports" },
];

export const StoryTopNav: StoryObj<StoryArgs> = {
  name: "Top Nav",
  args: { hasAccount: true, hasSearch: true, hasItems: false },
  render: ({ hasAccount, hasSearch, hasItems }) => (
    <TopNav
      items={hasItems ? items : undefined}
      account={
        hasAccount ? (
          <SelectField aria-label="Account" placeholder="Select SAN">
            <SelectItem id="a">Account A</SelectItem>
            <SelectItem id="b">Account B</SelectItem>
          </SelectField>
        ) : undefined
      }
      search={
        hasSearch ? (
          <Search aria-label="Global search" placeholder="Global search" />
        ) : undefined
      }
    >
      <Avatar initials="BC" />
      <AppSuite items={apps} />
    </TopNav>
  ),
};
