import type { Meta, StoryObj } from "@storybook/react";
import { Footer } from "compositions";

/**
 * Organism. Composed of atoms and molecules: `Logo`, and `TextLinkList` with
 * `TextLink` and `TextStrong`. Link list density tightens at tablet width and
 * below.
 */
const meta: Meta<typeof Footer> = {
  component: Footer,
  title: "Organisms/Footer",
  parameters: { layout: "fullscreen" },
};
export default meta;

export const StoryFooter: StoryObj<typeof Footer> = {
  name: "Footer",
  render: (args) => <Footer {...args} />,
};
