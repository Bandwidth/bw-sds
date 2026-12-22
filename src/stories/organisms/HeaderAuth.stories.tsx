import type { Meta, StoryObj } from "@storybook/react";
import { HeaderAuth } from "compositions";
import { AuthProvider } from "data";
import { placeholder } from "images";
import { AuthContext } from "../../data/contexts/AuthContext";

/**
 * Organism. The account end of the header: "Log in" and "Register" buttons
 * when nobody is signed in, the user's avatar with its menu when somebody is.
 * In code `HeaderAuth` also draws the navigation pills before it; the Figma
 * component holds the account part only.
 *
 * HeaderAuth reads auth state from context. These stories supply that context
 * so both states can be reviewed in isolation.
 */
const meta: Meta<typeof HeaderAuth> = {
  component: HeaderAuth,
  title: "Organisms/Header Auth",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryHeaderAuthLoggedOut: StoryObj<typeof HeaderAuth> = {
  name: "Header Auth (logged out)",
  decorators: [
    (Story) => (
      <AuthProvider>
        <Story />
      </AuthProvider>
    ),
  ],
  render: () => <HeaderAuth />,
};

export const StoryHeaderAuthLoggedIn: StoryObj<typeof HeaderAuth> = {
  name: "Header Auth (logged in)",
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
  render: () => <HeaderAuth />,
};
