import type { Meta, StoryObj } from "@storybook/react";
import {
  AIChatBox,
  AIChatCodeBlock,
  AIChatResponse,
  AIChatUserMessage,
  AIChatbot,
  AIConversation,
  AISidebar,
  type AIChatbotProps,
} from "compositions";
import { placeholder } from "images";
import { Avatar } from "primitives";
import { useState } from "react";
import {
  chatBoxActions,
  chats,
  code,
  highlight,
  response,
  userMessage,
} from "./aiChatPlaceholders";

/**
 * Organism. The whole AI chat section, composed of `AISidebar`,
 * `AIConversation` (holding `AIChatUserMessage`, `AIChatResponse` and
 * `AIChatCodeBlock`) and `AIChatBox`. Figma `Device` is the `device` prop;
 * leave it unset and the layout follows the screen width.
 *
 * The content is placeholder. Sending a message in these stories adds it to
 * the conversation; nothing answers.
 */
const meta: Meta<typeof AIChatbot> = {
  component: AIChatbot,
  title: "Organisms/AI Chatbot",
  parameters: { layout: "fullscreen" },
  argTypes: {
    device: { control: "select", options: ["desktop", "mobile"] },
    sidebar: { control: false },
    chatBox: { control: false },
    children: { control: false },
  },
};
export default meta;
type Story = StoryObj<typeof AIChatbot>;

function Example(args: AIChatbotProps) {
  const [sent, setSent] = useState<string[]>([]);
  return (
    <AIChatbot
      {...args}
      sidebar={
        <AISidebar
          title="Flippy chats"
          accountName="flippy@figma.com"
          avatar={<Avatar size="small" src={placeholder} alt="" />}
        >
          {chats}
        </AISidebar>
      }
      chatBox={
        <AIChatBox
          actions={chatBoxActions}
          onSubmit={(message) => setSent((messages) => [...messages, message])}
        />
      }
    >
      <AIConversation>
        <AIChatUserMessage>{userMessage}</AIChatUserMessage>
        <AIChatResponse>{response}</AIChatResponse>
        <AIChatCodeBlock>{highlight(code)}</AIChatCodeBlock>
        {sent.map((message, index) => (
          <AIChatUserMessage key={index}>{message}</AIChatUserMessage>
        ))}
      </AIConversation>
    </AIChatbot>
  );
}

export const StoryAIChatbot: Story = {
  name: "AI Chatbot",
  args: { device: "desktop" },
  render: (args) => <Example {...args} />,
};

export const StoryAIChatbotDesktop: Story = {
  name: "AI Chatbot (Device: Desktop)",
  args: { device: "desktop" },
  render: (args) => (
    <div style={{ width: 1200 }}>
      <Example {...args} />
    </div>
  ),
};

export const StoryAIChatbotMobile: Story = {
  name: "AI Chatbot (Device: Mobile)",
  args: { device: "mobile" },
  render: (args) => (
    <div style={{ width: 375 }}>
      <Example {...args} />
    </div>
  ),
};

export const StoryAIChatbotFixedHeight: Story = {
  name: "AI Chatbot (fixed height, conversation scrolls)",
  args: { device: "desktop" },
  render: (args) => <Example {...args} style={{ height: 600 }} />,
};
