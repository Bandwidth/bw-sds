import type { Meta, StoryObj } from "@storybook/react";
import {
  Card,
  CardGridContentList,
  CardGridIcon,
  CardGridImage,
  CardGridPricing,
  CardGridReviews,
  CardGridTestimonials,
  PricingCard,
  ReviewCard,
  TestimonialCard,
} from "compositions";
import { useMediaQuery } from "hooks";
import { IconInfo } from "icons";
import { placeholder } from "images";
import {
  Button,
  ButtonGroup,
  Image,
  Navigation,
  NavigationPill,
  Text,
  TextContentHeading,
  TextHeading,
} from "primitives";
import { useState } from "react";

/**
 * Organisms. A section with a heading above a set of cards. There is one
 * component per kind of card: icon, image, content list, pricing,
 * testimonials and reviews. Each takes the heading as a prop and the cards
 * as children.
 *
 * The sections follow the viewport: below 600px they use the spacing of the
 * Mobile frame in Figma and the cards stack. The "(mobile)" stories open in
 * a narrow viewport to show that.
 */
const meta: Meta<{ count: number }> = {
  component: CardGridIcon,
  title: "Organisms/Card Grid",
  parameters: { layout: "fullscreen" },
  argTypes: {
    count: { control: { type: "range", min: 1, max: 6 } },
  },
};
export default meta;
type Story = StoryObj<{ count: number }>;

const mobile = { viewport: { defaultViewport: "mobile1" } };
const items = (count: number) => Array.from({ length: count }, (_, i) => i);
const body =
  "Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story.";
const heading = (
  <TextContentHeading heading="Heading" subheading="Subheading" />
);

export const StoryCardGridIcon: Story = {
  name: "Card Grid Icon",
  args: { count: 6 },
  render: ({ count }) => (
    <CardGridIcon heading={heading}>
      {items(count).map((i) => (
        <Card key={i} direction="horizontal" asset={<IconInfo size="32" />}>
          <TextHeading>Title</TextHeading>
          <Text>{body}</Text>
        </Card>
      ))}
    </CardGridIcon>
  ),
};

export const StoryCardGridIconMobile: Story = {
  ...StoryCardGridIcon,
  name: "Card Grid Icon (mobile)",
  parameters: mobile,
};

export const StoryCardGridImage: Story = {
  name: "Card Grid Image",
  args: { count: 6 },
  render: ({ count }) => (
    <CardGridImage heading={heading}>
      {items(count).map((i) => (
        <Card
          key={i}
          variant="stroke"
          padding="600"
          asset={
            <Image alt="" aspectRatio="1-1" size="small" src={placeholder} />
          }
        >
          <TextHeading>Title</TextHeading>
          <Text>{body}</Text>
        </Card>
      ))}
    </CardGridImage>
  ),
};

export const StoryCardGridImageMobile: Story = {
  ...StoryCardGridImage,
  name: "Card Grid Image (mobile)",
  parameters: mobile,
};

function ContentListCards({ count }: { count: number }) {
  // Figma draws these cards with a border on desktop and without one on
  // mobile.
  const { isMobile } = useMediaQuery();
  return items(count).map((i) => (
    <Card
      key={i}
      direction="horizontal"
      variant={isMobile ? "default" : "stroke"}
      padding={isMobile ? undefined : "600"}
      asset={<Image alt="" aspectRatio="1-1" size="small" src={placeholder} />}
    >
      <TextHeading>Title</TextHeading>
      <Text>{body}</Text>
      <ButtonGroup align="start">
        <Button variant="neutral" onPress={() => {}}>
          Button
        </Button>
      </ButtonGroup>
    </Card>
  ));
}

export const StoryCardGridContentList: Story = {
  name: "Card Grid Content List",
  args: { count: 3 },
  render: ({ count }) => (
    <CardGridContentList heading={heading}>
      <ContentListCards count={count} />
    </CardGridContentList>
  ),
};

export const StoryCardGridContentListMobile: Story = {
  ...StoryCardGridContentList,
  name: "Card Grid Content List (mobile)",
  parameters: mobile,
};

function PricingExample({ count }: { count: number }) {
  const { isMobile } = useMediaQuery();
  const [interval, setInterval] = useState<"month" | "year">("month");
  return (
    <CardGridPricing
      navigation={
        <Navigation aria-label="Billing interval" direction="row">
          <NavigationPill
            isSelected={interval === "month"}
            onPress={() => setInterval("month")}
          >
            Monthly
          </NavigationPill>
          <NavigationPill
            isSelected={interval === "year"}
            onPress={() => setInterval("year")}
          >
            Yearly
          </NavigationPill>
        </Navigation>
      }
    >
      {items(count).map((i) => (
        <PricingCard
          key={i}
          sku={`sku-${i}`}
          interval={interval}
          heading="Title"
          price={String((interval === "month" ? 50 : 500) * (i + 1))}
          priceCurrency="$"
          priceLabel={interval === "month" ? "/ mo" : "/ yr"}
          size={isMobile ? "small" : "large"}
          action="Button"
          onAction={() => {}}
          list={["List item", "List item", "List item"]}
        />
      ))}
    </CardGridPricing>
  );
}

export const StoryCardGridPricing: Story = {
  name: "Card Grid Pricing",
  args: { count: 3 },
  render: ({ count }) => <PricingExample count={count} />,
};

export const StoryCardGridPricingMobile: Story = {
  ...StoryCardGridPricing,
  name: "Card Grid Pricing (mobile)",
  parameters: mobile,
};

export const StoryCardGridTestimonials: Story = {
  name: "Card Grid Testimonials",
  args: { count: 6 },
  render: ({ count }) => (
    <CardGridTestimonials heading={heading}>
      {items(count).map((i) => (
        <TestimonialCard
          key={i}
          heading="“Quote”"
          src={placeholder}
          username="description"
          name="Title"
        />
      ))}
    </CardGridTestimonials>
  ),
};

export const StoryCardGridTestimonialsMobile: Story = {
  ...StoryCardGridTestimonials,
  name: "Card Grid Testimonials (mobile)",
  parameters: mobile,
};

export const StoryCardGridReviews: Story = {
  name: "Card Grid Reviews",
  args: { count: 3 },
  render: ({ count }) => (
    <CardGridReviews heading={<TextHeading>Latest reviews</TextHeading>}>
      {items(count).map((i) => (
        <ReviewCard
          key={i}
          stars={5}
          title="Review title"
          body="Review body"
          name="Reviewer name"
          date="Date"
          src={placeholder}
        />
      ))}
    </CardGridReviews>
  ),
};

export const StoryCardGridReviewsMobile: Story = {
  ...StoryCardGridReviews,
  name: "Card Grid Reviews (mobile)",
  parameters: mobile,
};
