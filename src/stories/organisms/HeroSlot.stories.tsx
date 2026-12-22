import type { Meta, StoryObj } from "@storybook/react";
import { Hero } from "compositions";
import { Flex } from "layout";
import { Button, Search, Tag, TextContentTitle } from "primitives";

/**
 * Organism. Figma calls this "Hero (Slot)": the hero section with an open
 * slot instead of a fixed title and call to action. In code it is `Hero`,
 * whose children are the slot; they are centered in a column.
 *
 * The "(mobile)" story opens in a narrow viewport, like the Mobile frame in
 * Figma.
 */
const meta: Meta<typeof Hero> = {
  component: Hero,
  title: "Organisms/Hero",
  parameters: { layout: "fullscreen" },
  args: { variant: "subtle" },
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["subtle", "brand", "neutral", "stroke"],
    },
    padding: {
      control: { type: "select" },
      options: ["600", "800", "1200", "1600", "4000"],
    },
  },
};
export default meta;
type Story = StoryObj<typeof Hero>;

export const StoryHeroSlot: Story = {
  name: "Hero (Slot)",
  render: (args) => (
    <Hero {...args}>
      <Tag scheme="brand">New</Tag>
      <TextContentTitle
        align="center"
        title="Find a number"
        subtitle="Any content can sit in the slot."
      />
      <Flex alignSecondary="center" gap="300">
        <Search aria-label="Search numbers" placeholder="Area code or city" />
        <Button onPress={() => {}}>Search</Button>
      </Flex>
    </Hero>
  ),
};

export const StoryHeroSlotMobile: Story = {
  ...StoryHeroSlot,
  name: "Hero (Slot) (mobile)",
  parameters: { viewport: { defaultViewport: "mobile1" } },
};
