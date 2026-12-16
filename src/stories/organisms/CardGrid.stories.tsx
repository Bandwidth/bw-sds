import type { Meta, StoryObj } from "@storybook/react";
import { Card, TestimonialCard } from "compositions";
import { IconActivity } from "icons";
import { placeholder } from "images";
import { Flex, FlexItem, Section } from "layout";
import { Image, Text, TextContentHeading, TextHeading } from "primitives";
import { ReactNode } from "react";

/**
 * Organism. A `Section` with a `TextContentHeading` above a wrapping `Flex`
 * of cards. This is a composition pattern rather than a component: it matches
 * the Card Grid Code Connect templates, so the grid is built in the story
 * from `Section`, `Flex`, `TextContentHeading` and `Card`.
 */
const meta: Meta = {
  title: "Organisms/Card Grid",
  parameters: { layout: "fullscreen" },
  argTypes: {
    count: { control: { type: "range", min: 2, max: 6 } },
  },
  args: { count: 3 },
};
export default meta;
type Story = StoryObj<{ count: number }>;

function CardGrid({ children }: { children: ReactNode }) {
  return (
    <Section padding="1200">
      <Flex container gap="1200" direction="column" alignSecondary="stretch">
        <TextContentHeading
          heading="Section heading"
          subheading="Supporting subheading"
        />
        <FlexItem>
          <Flex wrap gap="1200">
            {children}
          </Flex>
        </FlexItem>
      </Flex>
    </Section>
  );
}

const items = (count: number) => Array.from({ length: count }, (_, i) => i);

export const StoryCardGridIcon: Story = {
  name: "Card Grid Icon",
  render: ({ count }) => (
    <CardGrid>
      {items(count).map((i) => (
        <Card key={i} asset={<IconActivity size="32" />}>
          <TextHeading>Card heading</TextHeading>
          <Text>Short description of the feature this card describes.</Text>
        </Card>
      ))}
    </CardGrid>
  ),
};

export const StoryCardGridImage: Story = {
  name: "Card Grid Image",
  render: ({ count }) => (
    <CardGrid>
      {items(count).map((i) => (
        <Card
          key={i}
          asset={
            <Image alt="" aspectRatio="4-3" size="medium" src={placeholder} />
          }
        >
          <TextHeading>Card heading</TextHeading>
          <Text>Short description of the item this card describes.</Text>
        </Card>
      ))}
    </CardGrid>
  ),
};

export const StoryCardGridTestimonials: Story = {
  name: "Card Grid Testimonials",
  render: ({ count }) => (
    <CardGrid>
      {items(count).map((i) => (
        <TestimonialCard
          key={i}
          heading="“Something splendid”"
          src={placeholder}
          username="fullname421"
          name="Full Name"
        />
      ))}
    </CardGrid>
  ),
};
