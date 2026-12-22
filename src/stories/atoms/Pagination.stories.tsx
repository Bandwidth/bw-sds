import type { Meta, StoryObj } from "@storybook/react";
import { Flex } from "layout";
import {
  PaginationGap,
  PaginationNext,
  PaginationPage,
  PaginationPrevious,
} from "primitives";

/**
 * Atoms. The parts of a pagination: a page link, the gap between page
 * ranges, and the previous and next links. The composed control is under
 * Molecules/Pagination.
 */
const meta: Meta<typeof PaginationPage> = {
  component: PaginationPage,
  title: "Atoms/Pagination",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryPaginationPage: StoryObj<typeof PaginationPage> = {
  name: "Pagination Page",
  args: { children: "1", href: "?page=1", current: false },
  argTypes: { current: { control: "boolean" } },
  render: (args) => <PaginationPage {...args} />,
};

export const StoryPaginationPageStates: StoryObj<typeof PaginationPage> = {
  name: "Pagination Page (all states)",
  render: () => (
    <Flex gap="200" alignSecondary="center">
      <PaginationPage href="?page=1">1</PaginationPage>
      <PaginationPage href="?page=2" current>
        2
      </PaginationPage>
    </Flex>
  ),
};

export const StoryPaginationGap: StoryObj<typeof PaginationGap> = {
  name: "Pagination Gap",
  render: () => <PaginationGap />,
};

type PaginationLinkStoryArgs = { state: "default" | "disabled" };
const linkArgTypes = {
  state: { control: "inline-radio", options: ["default", "disabled"] },
} as const;

export const StoryPaginationPrevious: StoryObj<PaginationLinkStoryArgs> = {
  name: "Pagination Previous",
  args: { state: "default" },
  argTypes: linkArgTypes,
  render: ({ state }) => (
    <PaginationPrevious href={state === "disabled" ? null : "?page=1"} />
  ),
};

export const StoryPaginationNext: StoryObj<PaginationLinkStoryArgs> = {
  name: "Pagination Next",
  args: { state: "default" },
  argTypes: linkArgTypes,
  render: ({ state }) => (
    <PaginationNext href={state === "disabled" ? null : "?page=3"} />
  ),
};

export const StoryPaginationLinkStates: StoryObj = {
  name: "Pagination Previous and Next (all states)",
  render: () => (
    <Flex direction="column" gap="400">
      <Flex gap="200">
        <PaginationPrevious href="?page=1" />
        <PaginationNext href="?page=3" />
      </Flex>
      <Flex gap="200">
        <PaginationPrevious />
        <PaginationNext />
      </Flex>
    </Flex>
  ),
};
