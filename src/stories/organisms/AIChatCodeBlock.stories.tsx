import type { Meta, StoryObj } from "@storybook/react";
import { AIChatCodeBlock } from "compositions";
import { code, highlight } from "./aiChatPlaceholders";

/**
 * Organism part. A block of code in a conversation: numbered lines, the code
 * and a copy button. Pass the code as the `code` string (with `language`, as
 * Alloy's CodeBlock does) and it shows in one colour. To show it coloured,
 * pass already highlighted markup as children (the Figma `Code` slot):
 * elements with highlight.js class names take the colours of the Figma sample.
 */
const meta: Meta<typeof AIChatCodeBlock> = {
  component: AIChatCodeBlock,
  title: "Organisms/AI Chat Code Block",
  parameters: { layout: "padded" },
  argTypes: { children: { control: false } },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 800 }}>
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof AIChatCodeBlock>;

export const StoryAIChatCodeBlock: Story = {
  name: "AI Chat Code Block",
  args: { code, language: "typescript", copyButton: true },
};

export const StoryAIChatCodeBlockHighlighted: Story = {
  name: "AI Chat Code Block (highlighted children)",
  args: { children: highlight(code) },
};

export const StoryAIChatCodeBlockNoCopy: Story = {
  name: "AI Chat Code Block (no copy button, narrow)",
  args: { children: highlight(code), copyButton: false },
  decorators: [
    (Story) => (
      <div style={{ width: 327 }}>
        <Story />
      </div>
    ),
  ],
};
