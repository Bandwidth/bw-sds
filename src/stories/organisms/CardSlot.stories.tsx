import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "compositions";
import { Flex } from "layout";
import {
  Button,
  ButtonGroup,
  Tag,
  Text,
  TextHeading,
  TextSmall,
} from "primitives";

/**
 * Organism. Figma calls this "Card (Slot)": the bordered card with an open
 * slot instead of the fixed heading, body and button. In code it is `Card`
 * with `variant="stroke"` and `padding="600"`, whose children are the slot.
 * The card with its fixed parts is under Molecules/Cards.
 */
const meta: Meta<typeof Card> = {
  component: Card,
  title: "Organisms/Cards",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryCardSlot: StoryObj<typeof Card> = {
  name: "Card (Slot)",
  render: () => (
    <Card variant="stroke" padding="600" style={{ minWidth: 240 }}>
      <Flex direction="column" gap="200">
        <Tag scheme="positive">Active</Tag>
        <TextHeading>Messaging</TextHeading>
        <Text>Any content can sit in the slot.</Text>
      </Flex>
      <TextSmall>Updated today</TextSmall>
      <ButtonGroup align="start">
        <Button variant="neutral" onPress={() => {}}>
          Open
        </Button>
      </ButtonGroup>
    </Card>
  ),
};

export const StoryCardSlotOneChild: StoryObj<typeof Card> = {
  name: "Card (Slot), one child",
  render: () => (
    <Card variant="stroke" padding="600" style={{ minWidth: 240 }}>
      <Text>Slot</Text>
    </Card>
  ),
};
