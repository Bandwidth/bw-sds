import type { Meta, StoryObj } from "@storybook/react";
import { AISidebar, AISidebarItem } from "compositions";
import { placeholder } from "images";
import { Avatar } from "primitives";
import { chats } from "./aiChatPlaceholders";

/**
 * Organism. The side of the AI chatbot: its name, a new chat button, `Search`,
 * the list of chats (the Figma `Block` slot, passed as `AISidebarItem`
 * children) and the signed-in account with its `Avatar`. The menu button
 * collapses it to the top row, which is how the mobile `AIChatbot` shows it.
 */
const meta: Meta<typeof AISidebar> = {
  component: AISidebar,
  title: "Organisms/AI Sidebar",
  parameters: { layout: "fullscreen" },
  argTypes: {
    children: { control: false },
    avatar: { control: false },
    collapsed: { control: "boolean" },
  },
  decorators: [
    (Story) => (
      <div style={{ display: "flex", height: 800 }}>
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof AISidebar>;

const avatar = <Avatar size="small" src={placeholder} alt="" />;

export const StoryAISidebar: Story = {
  name: "AI Sidebar",
  args: {
    title: "Flippy chats",
    listHeading: "Chats",
    searchPlaceholder: "Search",
    accountName: "flippy@figma.com",
    avatar,
    children: chats,
  },
};

export const StoryAISidebarCollapsed: Story = {
  name: "AI Sidebar (collapsed)",
  args: { ...StoryAISidebar.args, defaultCollapsed: true },
  decorators: [
    (Story) => (
      <div style={{ width: 375 }}>
        <Story />
      </div>
    ),
  ],
};

export const StoryAISidebarLinks: Story = {
  name: "AI Sidebar (links, long names)",
  args: {
    ...StoryAISidebar.args,
    children: (
      <>
        <AISidebarItem href="#one" isSelected>
          A chat with a name that is longer than the sidebar is wide
        </AISidebarItem>
        <AISidebarItem href="#two">Second chat</AISidebarItem>
      </>
    ),
  },
};
