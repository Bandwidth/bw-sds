import type { Meta, StoryObj } from "@storybook/react";
import { AppSuite, type NavItem } from "compositions";
import {
  IconStar,
  IconTrendingUp,
  IconUser,
  IconUserCheck,
  IconYoutube,
} from "icons";

/**
 * Molecule. The app switcher of the top nav: an icon button that opens a
 * panel with one navigation button per app, two to a row.
 */
const meta: Meta<typeof AppSuite> = {
  component: AppSuite,
  title: "Molecules/App Suite",
  parameters: { layout: "centered" },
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

export const StoryAppSuite: StoryObj<{ open: boolean }> = {
  name: "App Suite",
  args: { open: false },
  argTypes: { open: { control: "boolean" } },
  // The key remounts the trigger so the control can set the starting state.
  render: ({ open }) => (
    <AppSuite key={String(open)} defaultOpen={open} items={apps} />
  ),
};

export const StoryAppSuiteOpen: StoryObj<typeof AppSuite> = {
  name: "App Suite (open)",
  parameters: { layout: "padded" },
  render: () => (
    <div
      style={{
        alignItems: "flex-start",
        display: "flex",
        height: "18rem",
        justifyContent: "flex-end",
      }}
    >
      <AppSuite defaultOpen items={apps} />
    </div>
  ),
};
