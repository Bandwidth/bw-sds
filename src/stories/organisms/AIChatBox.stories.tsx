import type { Meta, StoryObj } from "@storybook/react";
import { AIChatBox } from "compositions";
import { Flex } from "layout";
import { chatBoxActions } from "./aiChatPlaceholders";

/**
 * Organism. The message input of the AI chat: a text field, optional action
 * buttons (`IconButton`) and the send button. Figma `State=Default` is the
 * empty box, with send disabled; `State=Active` is the box holding text.
 * Enter sends, Shift+Enter adds a line.
 */
const meta: Meta<typeof AIChatBox> = {
  component: AIChatBox,
  title: "Organisms/AI Chat Box",
  parameters: { layout: "centered" },
  decorators: [
    (Story) => (
      <div style={{ width: 400 }}>
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof AIChatBox>;

export const StoryAIChatBox: Story = {
  name: "AI Chat Box",
  args: {
    placeholder: "What would you like to know?",
    defaultValue: "",
    isDisabled: false,
    actions: chatBoxActions,
  },
  argTypes: {
    actions: { control: false },
    defaultValue: {
      description:
        "Empty is Figma State=Default; any text is Figma State=Active.",
    },
  },
  // Keyed so a new starting text from the controls takes effect.
  render: (args) => <AIChatBox key={args.defaultValue} {...args} />,
};

export const StoryAIChatBoxStates: Story = {
  name: "AI Chat Box (all states)",
  render: () => (
    <Flex direction="column" gap="400">
      <AIChatBox actions={chatBoxActions} />
      <AIChatBox
        actions={chatBoxActions}
        defaultValue="What would you like to know?"
      />
    </Flex>
  ),
};

export const StoryAIChatBoxNoActions: Story = {
  name: "AI Chat Box (no actions)",
  args: { placeholder: "Ask a question" },
};
