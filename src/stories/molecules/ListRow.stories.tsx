import type { Meta, StoryObj } from "@storybook/react";
import { ListRow } from "compositions";
import { IconDownload, IconMoreHorizontal } from "icons";
import {
  Button,
  CheckboxField,
  IconButton,
  LinkedIndicator,
  MediaChip,
  StatusBadge,
  StepIndicator,
  Tag,
  TextLink,
  TextSmall,
  TextStrong,
} from "primitives";

const meta: Meta<typeof ListRow> = {
  component: ListRow,
  title: "Molecules/List Row",
  parameters: { layout: "padded" },
  decorators: [
    (Story) => (
      <div role="list" style={{ maxWidth: 800, width: "100%" }}>
        {Story()}
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof ListRow>;

export const StoryListRow: Story = {
  name: "List Row",
  args: { label: "Row label" },
  render: (args) => (
    <ListRow
      {...args}
      action={
        <Button variant="subtle" size="small">
          Action
        </Button>
      }
    >
      <StatusBadge status="active" />
    </ListRow>
  ),
};

/** The eight row types of the Figma component, in its order. */
export const StoryListRowTypes: Story = {
  name: "List Row (every type)",
  render: () => (
    <>
      <ListRow
        label="Row label"
        action={
          <Button variant="subtle" size="small">
            Action
          </Button>
        }
      >
        <StatusBadge status="active" />
      </ListRow>
      <ListRow
        fill="content"
        label={<TextSmall>Related object type</TextSmall>}
        action={
          <Button variant="subtle" size="small">
            Change
          </Button>
        }
      >
        <LinkedIndicator state="linked" packageName="Package name" />
      </ListRow>
      <ListRow
        leading={<CheckboxField aria-label="Select Result item" />}
        label="Result item"
      >
        <TextSmall>Attribute</TextSmall>
        <TextSmall>Attribute</TextSmall>
      </ListRow>
      <ListRow
        fill="content"
        label="Item"
        action={
          <Button variant="subtle" size="small">
            Retry
          </Button>
        }
      >
        <StatusBadge status="failed" />
        <TextSmall>Reason it failed and how to fix it</TextSmall>
      </ListRow>
      <ListRow
        leading={<MediaChip type="audio" alias="Alias" meta="Type · length" />}
        action={
          <IconButton aria-label="More actions" variant="subtle" size="small">
            <IconMoreHorizontal />
          </IconButton>
        }
      >
        <TextSmall>Used in count</TextSmall>
        <TextSmall>Uploaded by, date</TextSmall>
      </ListRow>
      <ListRow
        label="Item name"
        action={
          <IconButton aria-label="Download" variant="subtle" size="small">
            <IconDownload />
          </IconButton>
        }
      >
        <TextSmall>Scope</TextSmall>
        <TextSmall>Run by, date</TextSmall>
        <Tag scheme="positive" variant="secondary">
          Ready
        </Tag>
      </ListRow>
      <div style={{ maxWidth: 360 }}>
        <ListRow
          label={<TextStrong>Item title</TextStrong>}
          description="Detail or time"
        >
          <StatusBadge status="active" />
        </ListRow>
      </div>
      <ListRow
        label={<StepIndicator state="upcoming" number={2} label="Setup step" />}
        action={<TextLink href="#">Start</TextLink>}
      />
    </>
  ),
};
