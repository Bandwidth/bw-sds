import type { Meta, StoryObj } from "@storybook/react";
import { Panel } from "compositions";
import { placeholder } from "images";
import { Flex, FlexItem, Section } from "layout";
import { Image, Text, TextContentHeading } from "primitives";

/**
 * Organism. A `Section` holding a `Panel`, which lays out an `Image` beside
 * (or above) a content block. Composed of `Image`, `TextContentHeading` and
 * `Text`.
 */
const meta: Meta<typeof Panel> = {
  component: Panel,
  title: "Organisms/Panel",
  parameters: { layout: "fullscreen" },
  argTypes: {
    gap: {
      control: { type: "select" },
      options: ["400", "600", "1200"],
    },
  },
};
export default meta;
type Story = StoryObj<typeof Panel>;

const content = (
  <FlexItem size="half">
    <Flex direction="column" gap="600">
      <TextContentHeading
        heading="Section heading"
        subheading="Supporting subheading"
      />
      <Text>
        Placeholder body copy. Replace with content that explains the image
        beside it.
      </Text>
    </Flex>
  </FlexItem>
);

const image = (
  <Image src={placeholder} alt="" aspectRatio="4-3" size="medium" />
);

export const StoryPanelImage: Story = {
  name: "Panel Image",
  render: () => (
    <Section padding="1600" variant="brand">
      <Panel type="auto">
        <FlexItem size="fill">
          <Image src={placeholder} alt="" aspectRatio="fill" size="large" />
        </FlexItem>
      </Panel>
    </Section>
  ),
};

export const StoryPanelImageContent: Story = {
  name: "Panel Image + Content",
  args: { gap: "1200" },
  render: (args) => (
    <Section padding="1600" variant="stroke">
      <Panel alignSecondary="center" type="half" {...args}>
        {image}
        {content}
      </Panel>
    </Section>
  ),
};

export const StoryPanelImageContentReverse: Story = {
  name: "Panel Image + Content (reverse)",
  args: { gap: "1200" },
  render: (args) => (
    <Section padding="1600" variant="neutral">
      <Panel alignSecondary="center" type="half" {...args}>
        {content}
        {image}
      </Panel>
    </Section>
  ),
};

export const StoryPanelImageDouble: Story = {
  name: "Panel Image + Image",
  args: { gap: "1200" },
  render: (args) => (
    <Section padding="1600" variant="stroke">
      <Panel type="half" {...args}>
        {image}
        {image}
      </Panel>
    </Section>
  ),
};
