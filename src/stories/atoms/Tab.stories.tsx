import type { Meta, StoryObj } from "@storybook/react";
import { Tab, TabList, Tabs } from "primitives";

/**
 * Atom. One tab. It is active when the surrounding `Tabs` selects it
 * (`selectedKey`), so it is shown here inside a `TabList`. The full set with
 * panels is under Molecules/Tabs.
 */
const meta: Meta<typeof Tab> = {
  component: Tab,
  title: "Atoms/Tab",
  parameters: { layout: "centered" },
};
export default meta;

type TabStoryArgs = { label: string; active: boolean };

export const StoryTab: StoryObj<TabStoryArgs> = {
  name: "Tab",
  args: { label: "Label", active: false },
  argTypes: { active: { control: "boolean" } },
  render: ({ label, active }) => (
    <Tabs selectedKey={active ? "tab" : "other"}>
      <TabList aria-label="Tab">
        <Tab id="tab">{label}</Tab>
        {/* Tabs always selects one tab. This hidden one holds the selection
            so the tab above can be shown in its inactive state. */}
        <Tab id="other" style={{ display: "none" }}>
          Other
        </Tab>
      </TabList>
    </Tabs>
  ),
};

export const StoryTabStates: StoryObj<typeof Tab> = {
  name: "Tab (all states)",
  render: () => (
    <Tabs defaultSelectedKey="on">
      <TabList aria-label="Tab states">
        <Tab id="off">Active off</Tab>
        <Tab id="on">Active on</Tab>
      </TabList>
    </Tabs>
  ),
};
