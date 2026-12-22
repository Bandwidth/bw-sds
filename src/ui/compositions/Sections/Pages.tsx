import clsx from "clsx";
import { useMediaQuery } from "hooks";
import { IconSliders } from "icons";
import { Flex, FlexItem, Section, type SectionProps } from "layout";
import { IconButton } from "primitives";
import { useId, useState, type ReactNode } from "react";
import { Card } from "../Cards/Cards";
import "./pages.css";

export type PageAccordionProps = SectionProps & {
  /**
   * The heading above the accordion, for example a centered
   * `TextContentHeading`.
   */
  heading?: ReactNode;
};
/**
 * A page section with a heading and an `Accordion` in a centered column, for
 * a list of questions and answers. Pass the accordion as children.
 */
export function PageAccordion({
  children,
  heading,
  ...sectionProps
}: PageAccordionProps) {
  const { isMobile } = useMediaQuery();
  return (
    <Section padding={isMobile ? "600" : "1600"} {...sectionProps}>
      <Flex
        container
        direction="column"
        alignSecondary="center"
        gap={isMobile ? "600" : "1200"}
      >
        {heading}
        <div className="page-accordion-content">{children}</div>
      </Flex>
    </Section>
  );
}

export type PageNewsletterProps = SectionProps & {
  /**
   * The heading above the form, for example a centered `TextContentHeading`.
   */
  heading?: ReactNode;
};
/**
 * A page section that asks for a newsletter sign-up: a heading and a one-line
 * form, centered. Pass the form as children.
 */
export function PageNewsletter({
  children,
  heading,
  ...sectionProps
}: PageNewsletterProps) {
  const { isMobile } = useMediaQuery();
  return (
    <Section padding={isMobile ? "600" : "1600"} {...sectionProps}>
      <Flex
        container
        direction="column"
        alignPrimary="center"
        alignSecondary={isMobile ? "stretch" : "center"}
        gap="600"
      >
        {heading}
        {children}
      </Flex>
    </Section>
  );
}

export type PageProductProps = SectionProps & {
  /**
   * The product image. It takes one half of the section, the children take
   * the other. On small screens the image comes first.
   */
  image: ReactNode;
  /**
   * A control placed over the top corner of the image, for example an
   * `IconButton` that saves the product.
   */
  imageAction?: ReactNode;
};
/**
 * A page section for one product: its image on one side and a column with
 * the name, price, options, action and details on the other. Pass the column
 * content as children.
 */
export function PageProduct({
  children,
  image,
  imageAction,
  ...sectionProps
}: PageProductProps) {
  const { isMobile } = useMediaQuery();
  return (
    <Section padding={isMobile ? "600" : "1600"} {...sectionProps}>
      <Flex container wrap type="half" gap="1600">
        <FlexItem size="half" className="page-product-image">
          {image}
          {imageAction && (
            <div className="page-product-image-action">{imageAction}</div>
          )}
        </FlexItem>
        <FlexItem size="half">
          <Flex direction="column" alignSecondary="stretch" gap="600">
            {children}
          </Flex>
        </FlexItem>
      </Flex>
    </Section>
  );
}

export type PageProductResultsProps = SectionProps & {
  /**
   * The filter fields. They sit in a card beside the results. On small
   * screens the card is closed and a button next to the search opens it.
   */
  filterMenu?: ReactNode;
  /**
   * The accessible name of the button that opens the filter menu on small
   * screens.
   */
  filterMenuLabel?: string;
  /**
   * The search field at the start of the bar above the results.
   */
  search?: ReactNode;
  /**
   * The control at the end of the bar above the results, for example a
   * `TagToggleGroup` that sorts them.
   */
  tags?: ReactNode;
};
/**
 * A page section that lists products: a filter menu, a bar with a search and
 * sort tags, and the result cards three per row. Pass the cards as children.
 */
export function PageProductResults({
  children,
  filterMenu,
  filterMenuLabel = "Filters",
  search,
  tags,
  ...sectionProps
}: PageProductResultsProps) {
  const { isMobile } = useMediaQuery();
  const [filterMenuOpen, setFilterMenuOpen] = useState(false);
  const filterMenuId = useId();

  const gap = isMobile ? "600" : "1600";
  const showFilterMenu = filterMenu && (!isMobile || filterMenuOpen);
  const filterMenuCard = showFilterMenu && (
    <Card
      id={filterMenuId}
      variant="stroke"
      className="page-product-results-filter-menu"
    >
      {filterMenu}
    </Card>
  );

  return (
    <Section padding={isMobile ? "600" : "800"} {...sectionProps}>
      <Flex container wrap type="quarter" gap={gap}>
        {!isMobile && filterMenu && (
          <FlexItem size="minor">{filterMenuCard}</FlexItem>
        )}
        <FlexItem size={isMobile || !filterMenu ? "full" : "major"}>
          <Flex
            direction="column"
            alignSecondary="stretch"
            gap={isMobile ? "600" : "1200"}
          >
            {(search || tags || (isMobile && filterMenu)) && (
              <Flex
                wrap
                type="auto"
                alignPrimary="space-between"
                alignSecondary="center"
                gap="600"
                className="page-product-results-filter-bar"
              >
                <Flex
                  alignSecondary="center"
                  gap="600"
                  className={clsx(isMobile && "page-product-results-row")}
                >
                  {isMobile && filterMenu && (
                    <IconButton
                      aria-label={filterMenuLabel}
                      aria-expanded={filterMenuOpen}
                      aria-controls={filterMenuOpen ? filterMenuId : undefined}
                      onPress={() => setFilterMenuOpen((open) => !open)}
                    >
                      <IconSliders />
                    </IconButton>
                  )}
                  {isMobile ? (
                    <FlexItem size="fill">{search}</FlexItem>
                  ) : (
                    search
                  )}
                </Flex>
                {tags && (
                  <div
                    className={clsx(
                      isMobile &&
                        "page-product-results-row page-product-results-tags",
                    )}
                  >
                    {tags}
                  </div>
                )}
              </Flex>
            )}
            {isMobile && filterMenuCard}
            <Flex wrap type="third" gap="600">
              {children}
            </Flex>
          </Flex>
        </FlexItem>
      </Flex>
    </Section>
  );
}
