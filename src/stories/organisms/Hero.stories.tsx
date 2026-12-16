import type { Meta, StoryObj } from "@storybook/react";
import { Hero } from "compositions";
import { placeholder } from "images";
import { Button, ButtonGroup, Form, Input, TextContentTitle } from "primitives";

/**
 * Organism. A full-width `Section` that centers a title block and a call to
 * action. Composed of `TextContentTitle` and either `ButtonGroup` + `Button`
 * or `Form` + `Input` + `Button`.
 *
 * Content is passed as children, so the same organism covers the Basic,
 * Actions, Form, Image and Newsletter variants in Figma.
 */
const meta: Meta<typeof Hero> = {
  component: Hero,
  title: "Organisms/Hero",
  parameters: { layout: "fullscreen" },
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

const title = (
  <TextContentTitle
    align="center"
    title="Headline goes here"
    subtitle="A short supporting sentence that explains the page."
  />
);

export const StoryHeroBasic: Story = {
  name: "Hero Basic",
  args: { variant: "subtle" },
  render: (args) => <Hero {...args}>{title}</Hero>,
};

export const StoryHeroActions: Story = {
  name: "Hero Actions",
  args: { variant: "subtle" },
  render: (args) => (
    <Hero {...args}>
      {title}
      <ButtonGroup>
        <Button onPress={() => {}}>Primary action</Button>
        <Button variant="neutral" onPress={() => {}}>
          Secondary action
        </Button>
      </ButtonGroup>
    </Hero>
  ),
};

export const StoryHeroNewsletter: Story = {
  name: "Hero Newsletter",
  args: { variant: "stroke" },
  render: (args) => (
    <Hero {...args}>
      {title}
      <Form singleLine>
        <Input aria-label="Email address" placeholder="you@example.com" />
        <Button variant="neutral" onPress={() => {}}>
          Get updates
        </Button>
      </Form>
    </Hero>
  ),
};

export const StoryHeroImage: StoryObj<typeof Hero> = {
  name: "Hero Image",
  args: { padding: "4000" },
  render: ({ padding }) => (
    <Hero variant="image" src={placeholder} padding={padding}>
      <TextContentTitle align="center" title="Headline goes here" />
    </Hero>
  ),
};
