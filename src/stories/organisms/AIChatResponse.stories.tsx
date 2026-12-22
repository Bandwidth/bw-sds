import type { Meta, StoryObj } from "@storybook/react";
import { AIChatResponse } from "compositions";
import { IconMessageCircle } from "icons";
import { response } from "./aiChatPlaceholders";

/**
 * Organism part. A reply from the assistant: its mark and the reply text, at
 * most 560px wide. The mark defaults to the icon in Figma; pass `icon` to
 * change it.
 */
const meta: Meta<typeof AIChatResponse> = {
  component: AIChatResponse,
  title: "Organisms/AI Chat Response",
  parameters: { layout: "padded" },
  argTypes: { icon: { control: false } },
};
export default meta;
type Story = StoryObj<typeof AIChatResponse>;

export const StoryAIChatResponse: Story = {
  name: "AI Chat Response",
  args: { children: response },
};

export const StoryAIChatResponseIcon: Story = {
  name: "AI Chat Response (other icon, two paragraphs)",
  render: () => (
    <AIChatResponse icon={<IconMessageCircle size="20" />}>
      <p>{response}</p>
      <p>A second paragraph sits under the first.</p>
    </AIChatResponse>
  ),
};
