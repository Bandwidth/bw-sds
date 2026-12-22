import { useMediaQuery } from "hooks";
import {
  Flex,
  FlexItem,
  Section,
  type FlexProps,
  type SectionProps,
} from "layout";
import type { ReactNode } from "react";

type Gap = NonNullable<FlexProps["gap"]>;
/** A spacing value for the desktop frame and one for the mobile frame. */
type ByPlatform = { desktop: Gap; mobile: Gap };

type CardGridSectionProps = SectionProps & {
  /** What sits above the cards. */
  top?: ReactNode;
  /** Space between `top` and the cards. */
  gap: ByPlatform;
  /** Space between the cards. */
  cardGap: ByPlatform;
  /** "grid" places three cards per row, "list" stacks them. */
  arrangement: "grid" | "list";
};

/**
 * The shared frame of every card grid: a `Section`, an optional block above
 * and the cards below. Padding and gaps follow the viewport, the way the
 * Desktop and Mobile frames in Figma do.
 */
function CardGridSection({
  arrangement,
  cardGap,
  children,
  gap,
  top,
  ...sectionProps
}: CardGridSectionProps) {
  const { isMobile } = useMediaQuery();
  const platform = isMobile ? "mobile" : "desktop";
  return (
    <Section padding={isMobile ? "600" : "1600"} {...sectionProps}>
      <Flex
        container
        direction="column"
        alignSecondary="stretch"
        gap={gap[platform]}
      >
        {top}
        <FlexItem>
          {arrangement === "grid" ? (
            <Flex wrap type="third" gap={cardGap[platform]}>
              {children}
            </Flex>
          ) : (
            <Flex
              direction="column"
              alignSecondary="stretch"
              gap={cardGap[platform]}
            >
              {children}
            </Flex>
          )}
        </FlexItem>
      </Flex>
    </Section>
  );
}

export type CardGridProps = SectionProps & {
  /**
   * The heading above the cards, for example a `TextContentHeading`.
   */
  heading?: ReactNode;
};

export type CardGridIconProps = CardGridProps;
/**
 * A section of cards with an icon, three per row. Pass the cards as children.
 */
export function CardGridIcon({ heading, ...props }: CardGridIconProps) {
  return (
    <CardGridSection
      arrangement="grid"
      gap={{ desktop: "1200", mobile: "1200" }}
      cardGap={{ desktop: "1600", mobile: "600" }}
      top={heading}
      {...props}
    />
  );
}

export type CardGridImageProps = CardGridProps;
/**
 * A section of cards with an image, three per row. Pass the cards as children.
 */
export function CardGridImage({ heading, ...props }: CardGridImageProps) {
  return (
    <CardGridSection
      arrangement="grid"
      gap={{ desktop: "1200", mobile: "1200" }}
      cardGap={{ desktop: "1200", mobile: "600" }}
      top={heading}
      {...props}
    />
  );
}

export type CardGridContentListProps = CardGridProps;
/**
 * A section of full-width cards stacked in a list. Pass the cards as children.
 */
export function CardGridContentList({
  heading,
  ...props
}: CardGridContentListProps) {
  return (
    <CardGridSection
      arrangement="list"
      gap={{ desktop: "1200", mobile: "1200" }}
      cardGap={{ desktop: "600", mobile: "1200" }}
      top={heading}
      {...props}
    />
  );
}

export type CardGridPricingProps = SectionProps & {
  /**
   * The switch above the cards, for example a `Navigation` of pills that
   * changes the billing interval. It is centered.
   */
  navigation?: ReactNode;
};
/**
 * A section of pricing cards, three per row. Pass `PricingCard`s as children.
 */
export function CardGridPricing({
  navigation,
  ...props
}: CardGridPricingProps) {
  return (
    <CardGridSection
      arrangement="grid"
      gap={{ desktop: "1200", mobile: "600" }}
      cardGap={{ desktop: "1600", mobile: "600" }}
      top={navigation && <Flex alignPrimary="center">{navigation}</Flex>}
      {...props}
    />
  );
}

export type CardGridTestimonialsProps = CardGridProps;
/**
 * A section of testimonials, three per row. Pass `TestimonialCard`s as
 * children.
 */
export function CardGridTestimonials({
  heading,
  ...props
}: CardGridTestimonialsProps) {
  return (
    <CardGridSection
      arrangement="grid"
      gap={{ desktop: "1200", mobile: "1200" }}
      cardGap={{ desktop: "1200", mobile: "600" }}
      top={heading}
      {...props}
    />
  );
}

export type CardGridReviewsProps = CardGridProps;
/**
 * A section of reviews, three per row. Pass `ReviewCard`s as children.
 */
export function CardGridReviews({ heading, ...props }: CardGridReviewsProps) {
  return (
    <CardGridSection
      arrangement="grid"
      gap={{ desktop: "1200", mobile: "600" }}
      cardGap={{ desktop: "1200", mobile: "600" }}
      top={heading}
      {...props}
    />
  );
}
