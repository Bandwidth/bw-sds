import type { Meta, StoryObj } from "@storybook/react";
import { Flex } from "layout";
import {
  AccountPath,
  Country,
  Identifier,
  LinkedIndicator,
  MediaChip,
  ProgressBar,
  PropertyField,
  Skeleton,
  StatusBadge,
  StepIndicator,
  TagKeyValue,
} from "primitives";

const meta: Meta = {
  title: "Atoms/Lighthouse",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryStatusBadge: StoryObj<typeof StatusBadge> = {
  name: "Status Badge",
  render: (args) => (
    <Flex wrap gap="300" alignPrimary="center">
      <StatusBadge {...args} status="active" />
      <StatusBadge {...args} status="ready-to-activate" />
      <StatusBadge {...args} status="pending" />
      <StatusBadge {...args} status="provisioning" />
      <StatusBadge {...args} status="failed" />
      <StatusBadge {...args} status="not-available" />
    </Flex>
  ),
};

export const StoryCountry: StoryObj<typeof Country> = {
  name: "Country",
  args: { code: "US", name: "United States", showName: true },
  render: (args) => <Country {...args} />,
};

export const StoryTagKeyValue: StoryObj<typeof TagKeyValue> = {
  name: "Tag Key Value",
  args: { tagKey: "env", value: "prod" },
  render: (args) => (
    <Flex gap="200">
      <TagKeyValue {...args} />
      <TagKeyValue {...args} onRemove={() => {}} />
    </Flex>
  ),
};

export const StoryLinkedIndicator: StoryObj<typeof LinkedIndicator> = {
  name: "Linked Indicator",
  args: { packageName: "US routing VCP" },
  render: (args) => (
    <Flex direction="column" gap="300">
      <LinkedIndicator {...args} state="linked" />
      <LinkedIndicator {...args} state="overridden" />
      <LinkedIndicator state="none" />
    </Flex>
  ),
};

export const StoryPropertyField: StoryObj<typeof PropertyField> = {
  name: "Property Field",
  args: { label: "Rate center", children: "Raleigh, NC" },
  argTypes: {
    direction: { control: "select", options: ["vertical", "horizontal"] },
  },
  render: (args) => <PropertyField {...args} />,
};

export const StoryMediaChip: StoryObj<typeof MediaChip> = {
  name: "Media Chip",
  args: { alias: "Main greeting", meta: "0:42" },
  render: (args) => (
    <Flex direction="column" gap="300">
      <MediaChip {...args} type="audio" onAction={() => {}} />
      <MediaChip alias="LOA.pdf" meta="120 KB" type="document" />
    </Flex>
  ),
};

export const StoryAccountPath: StoryObj<typeof AccountPath> = {
  name: "Account Path",
  args: {
    levels: [
      { label: "Acme Corp", href: "#" },
      { label: "Acme East", href: "#" },
      { label: "Raleigh office" },
    ],
  },
  render: (args) => <AccountPath {...args} />,
};

export const StorySkeleton: StoryObj<typeof Skeleton> = {
  name: "Skeleton",
  render: () => (
    <Flex direction="column" gap="300" style={{ width: 240 }}>
      <Skeleton shape="text" />
      <Skeleton shape="block" />
      <Skeleton shape="circle" />
    </Flex>
  ),
};

export const StoryProgressBar: StoryObj<typeof ProgressBar> = {
  name: "Progress Bar",
  render: () => (
    <Flex direction="column" gap="400" style={{ width: 320 }}>
      <ProgressBar aria-label="Order" state="in-progress" value={40}>
        40 of 100 numbers
      </ProgressBar>
      <ProgressBar aria-label="Order" state="complete" value={100}>
        Complete
      </ProgressBar>
      <ProgressBar aria-label="Order" state="failed" value={60}>
        Failed at 60 of 100
      </ProgressBar>
    </Flex>
  ),
};

export const StoryStepIndicator: StoryObj<typeof StepIndicator> = {
  name: "Step Indicator",
  render: () => (
    <Flex gap="400">
      <StepIndicator state="complete" number={1} label="Select" />
      <StepIndicator state="current" number={2} label="Details" />
      <StepIndicator state="upcoming" number={3} label="Review" />
    </Flex>
  ),
};

export const StoryIdentifier: StoryObj<typeof Identifier> = {
  name: "Identifier",
  args: { value: "+1 919 555 0142" },
  render: (args) => <Identifier {...args} />,
};
