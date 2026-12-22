import type { Meta, StoryObj } from "@storybook/react";
import { ListRow, SectionCard } from "compositions";
import { Flex } from "layout";
import { Button, PropertyField, StatusBadge } from "primitives";

/**
 * Organism. The building block of details, library, catalog and task flow
 * pages: a section header and a content slot. `card` pads its content
 * (fields, groups, forms); `list` lets list rows or a data table run edge to
 * edge. Leave `title` out for a bare bordered card or list.
 */
const meta: Meta<typeof SectionCard> = {
  component: SectionCard,
  title: "Organisms/Section Card",
  parameters: { layout: "padded" },
};
export default meta;

type StoryArgs = {
  variant: "card" | "list";
  hasHeader: boolean;
  title: string;
  subHeading: string;
  hasActions: boolean;
};

const fields = (
  <dl style={{ margin: 0 }}>
    <Flex direction="column" gap="400">
      <PropertyField direction="horizontal" label="Label" value="Value" />
      <PropertyField direction="horizontal" label="Label" value="Value" />
    </Flex>
  </dl>
);

const rows = ["one", "two", "three"].map((key) => (
  <ListRow
    key={key}
    label="Row label"
    action={
      <Button size="small" variant="subtle">
        Action
      </Button>
    }
  >
    <StatusBadge status="active" />
  </ListRow>
));

export const StorySectionCard: StoryObj<StoryArgs> = {
  name: "Section Card",
  args: {
    variant: "card",
    hasHeader: true,
    title: "Section title",
    subHeading: "",
    hasActions: false,
  },
  argTypes: {
    variant: { control: "select", options: ["card", "list"] },
    hasHeader: { control: "boolean" },
    hasActions: { control: "boolean" },
  },
  render: ({ variant, hasHeader, title, subHeading, hasActions }) => (
    <SectionCard
      variant={variant}
      title={hasHeader ? title : undefined}
      subHeading={subHeading || undefined}
      headerActions={
        hasActions ? (
          <Button size="small" variant="neutral">
            Edit
          </Button>
        ) : undefined
      }
    >
      {variant === "card" ? fields : rows}
    </SectionCard>
  ),
};

export const StorySectionCardAll: StoryObj<typeof SectionCard> = {
  name: "Section Card (all styles)",
  render: () => (
    <Flex direction="column" gap="600">
      <SectionCard title="Section title">{fields}</SectionCard>
      <SectionCard variant="list" title="Section title">
        {rows}
      </SectionCard>
      <SectionCard
        title="Section title"
        subHeading="Supporting text for the section."
        headerActions={
          <Button size="small" variant="neutral">
            Edit
          </Button>
        }
      >
        {fields}
      </SectionCard>
      <SectionCard aria-label="Card without a header">{fields}</SectionCard>
      <SectionCard variant="list" aria-label="List without a header">
        {rows}
      </SectionCard>
    </Flex>
  ),
};
