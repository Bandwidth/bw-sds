/**
 * The app shell the template stories share: the TopNav and LeftNav organisms
 * with the placeholder content of the Figma templates. Stories only.
 */
import { AppSuite, LeftNav, TopNav, type NavItem } from "compositions";
import {
  IconAward,
  IconMessageSquare,
  IconMic,
  IconStar,
  IconTrendingUp,
  IconUser,
} from "icons";
import { Avatar, Search, SelectField, SelectItem, TextSmall } from "primitives";
import type { ReactNode } from "react";

const apps: NavItem[] = [
  { label: "Provisioning", to: "#provisioning", icon: <IconStar size="24" /> },
  { label: "Insights", to: "#insights", icon: <IconTrendingUp size="24" /> },
  { label: "Admin", to: "#admin", icon: <IconUser size="24" /> },
];

const sections: NavItem[] = [
  {
    label: "Inventory",
    to: "#inventory",
    icon: <IconStar size="24" />,
    isSelected: true,
  },
  { label: "Voice", to: "#voice", icon: <IconMic size="24" /> },
  { label: "Msg", to: "#msg", icon: <IconMessageSquare size="24" /> },
  { label: "Trust", to: "#trust", icon: <IconAward size="24" /> },
];

export function ShellTopNav() {
  return (
    <TopNav
      account={
        <SelectField aria-label="Account" placeholder="Select SAN">
          <SelectItem id="a">Account A</SelectItem>
          <SelectItem id="b">Account B</SelectItem>
        </SelectField>
      }
      search={<Search aria-label="Global search" placeholder="Global search" />}
    >
      <Avatar initials="BC" />
      <AppSuite items={apps} />
    </TopNav>
  );
}

export function ShellLeftNav() {
  return <LeftNav app="provisioning" items={sections} />;
}

/** Stands in for a chart, a table or a list. */
export function Placeholder({
  children,
  minHeight = "10rem",
}: {
  children: ReactNode;
  minHeight?: string;
}) {
  return (
    <div
      style={{
        alignItems: "center",
        background: "var(--sds-color-background-default-secondary)",
        borderRadius: "var(--sds-size-radius-200)",
        display: "flex",
        justifyContent: "center",
        minHeight,
      }}
    >
      <TextSmall>{children}</TextSmall>
    </div>
  );
}
