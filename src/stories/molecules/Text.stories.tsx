import type { Meta, StoryObj } from "@storybook/react";
import { Flex } from "layout";
import {
  TextContentHeading,
  TextContentTitle,
  TextLink,
  TextLinkList,
  TextList,
  TextListItem,
  TextPrice,
  TextStrong,
} from "primitives";

/**
 * Molecules. Text groups built from the text atoms: a heading or title with
 * its supporting line, lists with an optional title, and a price. The single
 * text styles are under Atoms/Text.
 */
const meta: Meta<typeof TextContentHeading> = {
  component: TextContentHeading,
  title: "Molecules/Text",
  parameters: { layout: "centered" },
};
export default meta;

const alignArgType = {
  align: { control: "inline-radio", options: ["start", "center"] },
} as const;

export const StoryTextContentHeading: StoryObj<typeof TextContentHeading> = {
  name: "Text Content Heading",
  args: { align: "start", heading: "Heading", subheading: "Subheading" },
  argTypes: alignArgType,
  render: (args) => <TextContentHeading {...args} />,
};

export const StoryTextContentTitle: StoryObj<typeof TextContentTitle> = {
  name: "Text Content Title",
  args: { align: "start", title: "Title", subtitle: "Subtitle" },
  argTypes: alignArgType,
  render: (args) => <TextContentTitle {...args} />,
};

export const StoryTextContentVariants: StoryObj = {
  name: "Text Content Heading and Title (all variants)",
  render: () => (
    <Flex direction="column" gap="800" alignSecondary="stretch">
      <TextContentHeading heading="Heading" subheading="Aligned to the start" />
      <TextContentHeading
        align="center"
        heading="Heading"
        subheading="Aligned to the center"
      />
      <TextContentHeading heading="Heading without a subheading" />
      <TextContentTitle title="Title" subtitle="Aligned to the start" />
      <TextContentTitle
        align="center"
        title="Title"
        subtitle="Aligned to the center"
      />
      <TextContentTitle title="Title without a subtitle" />
    </Flex>
  ),
};

type TextListStoryArgs = {
  density: "default" | "tight";
  hasTitle: boolean;
  title: string;
};
const listArgs: TextListStoryArgs = {
  density: "default",
  hasTitle: true,
  title: "Title",
};
const listArgTypes = {
  density: { control: "inline-radio", options: ["default", "tight"] },
  hasTitle: { control: "boolean" },
} as const;
const listItems = ["List item 1", "List item 2", "List item 3", "List item 4"];

export const StoryTextList: StoryObj<TextListStoryArgs> = {
  name: "Text List",
  args: { ...listArgs, hasTitle: false },
  argTypes: listArgTypes,
  render: ({ density, hasTitle, title }) => (
    <TextList
      density={density}
      title={hasTitle ? <TextStrong>{title}</TextStrong> : undefined}
    >
      {listItems.map((item) => (
        <TextListItem key={item}>{item}</TextListItem>
      ))}
    </TextList>
  ),
};

export const StoryTextLinkList: StoryObj<TextListStoryArgs> = {
  name: "Text Link List",
  args: listArgs,
  argTypes: listArgTypes,
  render: ({ density, hasTitle, title }) => (
    <TextLinkList
      density={density}
      title={hasTitle ? <TextStrong>{title}</TextStrong> : undefined}
    >
      {listItems.map((item) => (
        <TextListItem key={item}>
          <TextLink href="#">{item}</TextLink>
        </TextListItem>
      ))}
    </TextLinkList>
  ),
};

export const StoryTextListDensities: StoryObj = {
  name: "Text List and Text Link List (all densities)",
  render: () => (
    <Flex gap="1200">
      {(["default", "tight"] as const).map((density) => (
        <Flex key={density} gap="800">
          <TextList
            density={density}
            title={<TextStrong>List, {density}</TextStrong>}
          >
            {listItems.map((item) => (
              <TextListItem key={item}>{item}</TextListItem>
            ))}
          </TextList>
          <TextLinkList
            density={density}
            title={<TextStrong>Links, {density}</TextStrong>}
          >
            {listItems.map((item) => (
              <TextListItem key={item}>
                <TextLink href="#">{item}</TextLink>
              </TextListItem>
            ))}
          </TextLinkList>
        </Flex>
      ))}
    </Flex>
  ),
};

export const StoryTextPrice: StoryObj<typeof TextPrice> = {
  name: "Text Price",
  args: { currency: "$", price: "50", label: "/ mo", size: "large" },
  argTypes: {
    size: { control: "inline-radio", options: ["large", "small"] },
  },
  render: (args) => <TextPrice {...args} />,
};

export const StoryTextPriceSizes: StoryObj<typeof TextPrice> = {
  name: "Text Price (all sizes)",
  render: () => (
    <Flex gap="1200" alignSecondary="end">
      <TextPrice currency="$" price="50" label="/ mo" size="large" />
      <TextPrice currency="$" price="50" label="/ mo" size="small" />
      <TextPrice currency="$" price="50" size="large" />
    </Flex>
  ),
};
