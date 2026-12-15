import type { Meta, StoryObj } from "@storybook/react";
import {
  AIChatBox,
  AIChatCodeBlock,
  AIChatResponse,
  AIChatUserMessage,
  AIChatbot,
  AIConversation,
  AISidebar,
} from "compositions";
import { IconMessageCircle } from "icons";
import { Avatar, NavigationButton, Text } from "primitives";

const meta: Meta = {
  title: "Organisms/AI Chat",
  parameters: { layout: "fullscreen" },
};
export default meta;

const code = `export function greet(name: string) {
  return \`Hello, \${name}\`;
}

greet("Lighthouse");`;

const conversation = (
  <AIConversation>
    <AIChatUserMessage>Write me a greeting function.</AIChatUserMessage>
    <AIChatResponse icon={<IconMessageCircle size="20" />}>
      Sure. Here is a TypeScript function that greets someone by name.
    </AIChatResponse>
    <AIChatCodeBlock code={code} />
  </AIConversation>
);

const sidebar = (
  <AISidebar
    title="Chats"
    footer={
      <>
        <Avatar initials="A" size="small" />
        <Text>agent@example.com</Text>
      </>
    }
  >
    <NavigationButton direction="row" size="small" isSelected href="#">
      Greeting function
    </NavigationButton>
    <NavigationButton direction="row" size="small" href="#">
      Porting checklist
    </NavigationButton>
  </AISidebar>
);

export const StoryAIChatbot: StoryObj<typeof AIChatbot> = {
  name: "AI Chatbot",
  render: () => (
    <AIChatbot sidebar={sidebar} chatBox={<AIChatBox />}>
      {conversation}
    </AIChatbot>
  ),
};

const pad = { padding: 24, maxWidth: 840 };

export const StoryAIConversation: StoryObj = {
  name: "AI Conversation",
  render: () => <div style={pad}>{conversation}</div>,
};

export const StoryAIChatBox: StoryObj<typeof AIChatBox> = {
  name: "AI Chat Box",
  args: { placeholder: "What would you like to know?" },
  render: (args) => (
    <div style={pad}>
      <AIChatBox {...args} />
    </div>
  ),
};

export const StoryAISidebar: StoryObj = {
  name: "AI Sidebar",
  render: () => <div style={{ display: "flex", height: 600 }}>{sidebar}</div>,
};
