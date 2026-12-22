import type { Meta, StoryObj } from "@storybook/react";
import { AIChatUserMessage, AIConversation } from "compositions";
import { userMessage } from "./aiChatPlaceholders";

/**
 * Organism part. A message the user sent. It is at most 480px wide and sits
 * on the right of an `AIConversation`.
 */
const meta: Meta<typeof AIChatUserMessage> = {
  component: AIChatUserMessage,
  title: "Organisms/AI Chat User Message",
  parameters: { layout: "padded" },
};
export default meta;
type Story = StoryObj<typeof AIChatUserMessage>;

export const StoryAIChatUserMessage: Story = {
  name: "AI Chat User Message",
  args: { children: userMessage },
  decorators: [
    (Story) => (
      <div style={{ width: 480 }}>
        <Story />
      </div>
    ),
  ],
};

export const StoryAIChatUserMessageInConversation: Story = {
  name: "AI Chat User Message (in a conversation)",
  render: () => (
    <AIConversation>
      <AIChatUserMessage>{userMessage}</AIChatUserMessage>
      <AIChatUserMessage>
        A longer message wraps inside the bubble instead of growing wider than
        the limit, so a long question stays easy to read on a wide screen.
      </AIChatUserMessage>
    </AIConversation>
  ),
};
