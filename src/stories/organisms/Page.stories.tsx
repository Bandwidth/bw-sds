import type { Meta, StoryObj } from "@storybook/react";
import {
  PageAccordion,
  PageNewsletter,
  PageProduct,
  PageProductResults,
  ProductInfoCard,
} from "compositions";
import { useMediaQuery } from "hooks";
import { IconCheck, IconHeart } from "icons";
import { placeholder } from "images";
import { Flex } from "layout";
import {
  Accordion,
  AccordionItem,
  Button,
  CheckboxField,
  CheckboxGroup,
  Form,
  IconButton,
  Image,
  InputField,
  Search,
  SelectField,
  SelectItem,
  SliderField,
  Tag,
  TagToggle,
  TagToggleGroup,
  TagToggleList,
  Text,
  TextContentHeading,
  TextHeading,
  TextPrice,
} from "primitives";

/**
 * Organisms. Page sections with a fixed arrangement and open content:
 * questions and answers, one product, a list of products and a newsletter
 * sign-up. Each takes its named parts as props and its main content as
 * children.
 *
 * The sections follow the viewport: below 600px they use the spacing and the
 * order of the Mobile frame in Figma. The "(mobile)" stories open in a
 * narrow viewport to show that.
 */
const meta: Meta = {
  component: PageAccordion,
  title: "Organisms/Page",
  parameters: { layout: "fullscreen" },
};
export default meta;
type Story = StoryObj;

const mobile = { viewport: { defaultViewport: "mobile1" } };
const answer =
  "Answer the frequently asked question in a simple sentence, a longish paragraph, or even in a list.";

export const StoryPageAccordion: Story = {
  name: "Page Accordion",
  render: () => (
    <PageAccordion
      heading={
        <TextContentHeading
          align="center"
          heading="Heading"
          subheading="Subheading"
        />
      }
    >
      <Accordion defaultExpandedKeys={["1"]}>
        {["1", "2", "3", "4", "5"].map((id) => (
          <AccordionItem key={id} id={id} title="Title">
            {answer}
          </AccordionItem>
        ))}
      </Accordion>
    </PageAccordion>
  ),
};

export const StoryPageAccordionMobile: Story = {
  ...StoryPageAccordion,
  name: "Page Accordion (mobile)",
  parameters: mobile,
};

function ProductImage() {
  // Figma draws the image square on mobile and taller on desktop.
  const { isMobile } = useMediaQuery();
  return (
    <Image
      alt="Product"
      aspectRatio={isMobile ? "1-1" : "4-3"}
      size="fill"
      variant="default"
      src={placeholder}
    />
  );
}

export const StoryPageProduct: Story = {
  name: "Page Product",
  render: () => (
    <PageProduct
      image={<ProductImage />}
      imageAction={
        <IconButton aria-label="Save" size="small" onPress={() => {}}>
          <IconHeart />
        </IconButton>
      }
    >
      <Flex direction="column" gap="400">
        <TextHeading>Text Heading</TextHeading>
        <Flex direction="column" gap="100">
          <Tag scheme="positive">Tag</Tag>
          <TextPrice currency="$" price="50" />
        </Flex>
        <Text>Text</Text>
      </Flex>
      <Flex wrap type="half" gap="600">
        <SelectField label="Label" placeholder="Value" aria-label="Size">
          <SelectItem id="one">Value</SelectItem>
          <SelectItem id="two">Another value</SelectItem>
        </SelectField>
        <SelectField label="Label" placeholder="Value" aria-label="Color">
          <SelectItem id="one">Value</SelectItem>
          <SelectItem id="two">Another value</SelectItem>
        </SelectField>
      </Flex>
      <Button onPress={() => {}}>Button</Button>
      <Accordion defaultExpandedKeys={["1"]}>
        <AccordionItem id="1" title="Title">
          {answer}
        </AccordionItem>
      </Accordion>
    </PageProduct>
  ),
};

export const StoryPageProductMobile: Story = {
  ...StoryPageProduct,
  name: "Page Product (mobile)",
  parameters: mobile,
};

const filterMenu = (
  <>
    <Flex direction="column" gap="300">
      <Text>Keywords</Text>
      <Flex wrap gap="100">
        {["Spring", "Smart", "Modern"].map((keyword) => (
          <Tag key={keyword} variant="secondary" onRemove={() => {}}>
            {keyword}
          </Tag>
        ))}
      </Flex>
    </Flex>
    <CheckboxGroup aria-label="Options" defaultValue={["1", "2", "3"]}>
      {["1", "2", "3"].map((value) => (
        <CheckboxField
          key={value}
          value={value}
          label="Label"
          description="Description"
        />
      ))}
    </CheckboxGroup>
    <SliderField
      label="Label"
      defaultValue={[0, 100]}
      showOutput
      formatOptions={{ style: "currency", currency: "USD" }}
    />
    {["Color", "Size"].map((group) => (
      <Flex key={group} direction="column" gap="300">
        <Text>{group}</Text>
        <CheckboxGroup aria-label={group} defaultValue={["1", "2", "3"]}>
          {["1", "2", "3"].map((value) => (
            <CheckboxField key={value} value={value} label="Label" />
          ))}
        </CheckboxGroup>
      </Flex>
    ))}
  </>
);

export const StoryPageProductResults: Story = {
  name: "Page Product Results",
  render: () => (
    <PageProductResults
      filterMenu={filterMenu}
      search={<Search aria-label="Search products" placeholder="Search" />}
      tags={
        <TagToggleGroup
          aria-label="Sort by"
          selectionMode="single"
          defaultSelectedKeys={["new"]}
        >
          <TagToggleList>
            <TagToggle id="new" iconStart={<IconCheck />}>
              New
            </TagToggle>
            <TagToggle id="ascending">Price ascending</TagToggle>
            <TagToggle id="descending">Price descending</TagToggle>
            <TagToggle id="rating">Rating</TagToggle>
          </TagToggleList>
        </TagToggleGroup>
      }
    >
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <ProductInfoCard
          key={i}
          asset={
            <Image
              alt=""
              aspectRatio="1-1"
              size="fill"
              variant="default"
              src={placeholder}
            />
          }
          heading="Text"
          price="0"
          rating={4.5}
          description="Description"
        />
      ))}
    </PageProductResults>
  ),
};

export const StoryPageProductResultsMobile: Story = {
  ...StoryPageProductResults,
  name: "Page Product Results (mobile)",
  parameters: mobile,
};

function NewsletterHeading() {
  // Figma centers the heading on desktop and starts it at the edge on mobile.
  const { isMobile } = useMediaQuery();
  return (
    <TextContentHeading
      align={isMobile ? "start" : "center"}
      heading="Follow the latest trends"
      subheading="With our daily newsletter"
    />
  );
}

export const StoryPageNewsletter: Story = {
  name: "Page Newsletter",
  render: () => (
    <PageNewsletter heading={<NewsletterHeading />}>
      <Form singleLine onSubmit={(event) => event.preventDefault()}>
        <InputField
          aria-label="Email"
          type="email"
          placeholder="you@example.com"
        />
        <Button type="submit">Submit</Button>
      </Form>
    </PageNewsletter>
  ),
};

export const StoryPageNewsletterMobile: Story = {
  ...StoryPageNewsletter,
  name: "Page Newsletter (mobile)",
  parameters: mobile,
};
