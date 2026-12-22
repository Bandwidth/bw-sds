import type { Meta, StoryObj } from "@storybook/react";
import {
  AIChatCodeBlock,
  AIChatResponse,
  AIChatUserMessage,
  AIConversation,
} from "compositions";
import { code, highlight, response, userMessage } from "./aiChatPlaceholders";

/**
 * Organism. The messages of one chat, oldest first. The Figma `Content` slot
 * is `children`: `AIChatUserMessage`, `AIChatResponse` and `AIChatCodeBlock`.
 */
const meta: Meta<typeof AIConversation> = {
  component: AIConversation,
  title: "Organisms/AI Conversation",
  parameters: { layout: "padded" },
  argTypes: { children: { control: false } },
};
export default meta;
type Story = StoryObj<typeof AIConversation>;

const messages = (
  <>
    <AIChatUserMessage>{userMessage}</AIChatUserMessage>
    <AIChatResponse>{response}</AIChatResponse>
    <AIChatCodeBlock>{highlight(code)}</AIChatCodeBlock>
  </>
);

export const StoryAIConversation: Story = {
  name: "AI Conversation",
  args: { children: messages },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 804 }}>
        <Story />
      </div>
    ),
  ],
};

export const StoryAIConversationNarrow: Story = {
  name: "AI Conversation (narrow)",
  args: { children: messages },
  decorators: [
    (Story) => (
      <div style={{ width: 327 }}>
        <Story />
      </div>
    ),
  ],
};
