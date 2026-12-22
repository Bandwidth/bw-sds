import type { Meta, StoryObj } from "@storybook/react";
import { LeftNav, type LeftNavProps, type NavItem } from "compositions";
import {
  IconAward,
  IconBell,
  IconCheckCircle,
  IconDollarSign,
  IconMessageSquare,
  IconMic,
  IconPocket,
  IconPower,
  IconStar,
  IconUsers,
} from "icons";
import { Flex } from "layout";

/**
 * Organism. The rail down the left of a page, with one navigation button per
 * section of the current app. `app` sets the surface so the three apps can be
 * told apart. It fills the `leftNav` slot of a template.
 */
const meta: Meta<typeof LeftNav> = {
  component: LeftNav,
  title: "Organisms/Left Nav",
  parameters: { layout: "padded" },
};
export default meta;

type App = NonNullable<LeftNavProps["app"]>;

const sections: Record<App, NavItem[]> = {
  provisioning: [
    {
      label: "Inventory",
      to: "#inventory",
      icon: <IconStar size="24" />,
      isSelected: true,
    },
    { label: "Voice", to: "#voice", icon: <IconMic size="24" /> },
    { label: "Msg", to: "#msg", icon: <IconMessageSquare size="24" /> },
    { label: "Trust", to: "#trust", icon: <IconAward size="24" /> },
  ],
  admin: [
    {
      label: "Accounts",
      to: "#accounts",
      icon: <IconPocket size="24" />,
      isSelected: true,
    },
    { label: "Users", to: "#users", icon: <IconUsers size="24" /> },
    { label: "Billing", to: "#billing", icon: <IconDollarSign size="24" /> },
    {
      label: "Governance",
      to: "#governance",
      icon: <IconCheckCircle size="24" />,
    },
  ],
  "bw-admin": [
    {
      label: "Accounts",
      to: "#accounts",
      icon: <IconPocket size="24" />,
      isSelected: true,
    },
    { label: "Network", to: "#network", icon: <IconPower size="24" /> },
    { label: "Trust", to: "#trust", icon: <IconBell size="24" /> },
    { label: "Billing", to: "#billing", icon: <IconDollarSign size="24" /> },
    {
      label: "Governance",
      to: "#governance",
      icon: <IconCheckCircle size="24" />,
    },
  ],
};

function LeftNavExample({ app }: { app: App }) {
  return (
    <div style={{ height: "35rem" }}>
      <LeftNav app={app} items={sections[app]} />
    </div>
  );
}

export const StoryLeftNav: StoryObj<{ app: App }> = {
  name: "Left Nav",
  args: { app: "provisioning" },
  argTypes: {
    app: {
      control: "select",
      options: ["provisioning", "admin", "bw-admin"],
    },
  },
  render: ({ app }) => (
    <Flex>
      <LeftNavExample app={app} />
    </Flex>
  ),
};

export const StoryLeftNavAll: StoryObj<typeof LeftNav> = {
  name: "Left Nav (all apps)",
  render: () => (
    <Flex gap="600">
      <LeftNavExample app="provisioning" />
      <LeftNavExample app="admin" />
      <LeftNavExample app="bw-admin" />
    </Flex>
  ),
};
