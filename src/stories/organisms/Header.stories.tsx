import type { Meta, StoryObj } from "@storybook/react";
import { Header } from "compositions";
import { AuthProvider } from "data";
import { placeholder } from "images";
import { AuthContext } from "../../data/contexts/AuthContext";

/**
 * Organism. Composed of atoms and molecules: `Logo`, `Navigation` +
 * `NavigationPill`, `ButtonGroup` + `Button`, `Avatar`, `AvatarBlock`,
 * and `Menu`. Collapses to a modal menu at tablet width and below.
 *
 * Header reads auth state from context. These stories supply that context so
 * the organism can be reviewed in isolation.
 */
const meta: Meta<typeof Header> = {
  component: Header,
  title: "Organisms/Header",
  parameters: { layout: "fullscreen" },
};
export default meta;

export const StoryHeader: StoryObj<typeof Header> = {
  name: "Header (logged out)",
  decorators: [
    (Story) => (
      <AuthProvider>
        <Story />
      </AuthProvider>
    ),
  ],
  render: (args) => <Header {...args} />,
};

export const StoryHeaderLoggedIn: StoryObj<typeof Header> = {
  name: "Header (logged in)",
  decorators: [
    (Story) => (
      <AuthContext.Provider
        value={{
          user: { name: "Charlie Brown", avatar: placeholder },
          isLoading: false,
          error: null,
          login: async () => {},
          logout: () => {},
          clearError: () => {},
        }}
      >
        <Story />
      </AuthContext.Provider>
    ),
  ],
  render: (args) => <Header {...args} />,
};
