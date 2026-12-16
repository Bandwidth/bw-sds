import type { Preview } from "@storybook/react";
import "../src/index.css";
import "../src/theme.css";
import theme from "./theme";

const preview: Preview = {
  parameters: {
    options: {
      storySort: {
        order: [
          "SDS",
          "Foundations",
          "Atoms",
          "Molecules",
          "Organisms",
          "Templates",
          "Pages",
        ],
      },
    },
    docs: {
      theme: theme,
    },
  },

  tags: [],
};

export default preview;
