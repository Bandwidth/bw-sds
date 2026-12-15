import type { Preview } from "@storybook/react";
import "../src/index.css";
import "../src/theme.css";
import theme from "./theme";

const preview: Preview = {
  parameters: {
    docs: {
      theme: theme,
    },
    options: {
      // Mirrors the atomic sections of the SDS Figma file.
      storySort: {
        order: [
          "Overview",
          "Foundations",
          "Atoms",
          "Molecules",
          "Organisms",
          "Templates",
          "Pages",
          "Utilities",
        ],
      },
    },
  },

  tags: [],
};

export default preview;
