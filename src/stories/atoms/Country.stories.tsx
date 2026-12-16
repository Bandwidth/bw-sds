import type { Meta, StoryObj } from "@storybook/react";
import { Country } from "primitives";

const meta: Meta<typeof Country> = {
  component: Country,
  title: "Atoms/Country",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryCountry: StoryObj<typeof Country> = {
  name: "Country",
  args: { code: "US", name: "United States" },
  render: (args) => <Country {...args} />,
};

export const StoryCountryCodeOnly: StoryObj<typeof Country> = {
  name: "Country (code only)",
  args: { code: "US" },
  render: (args) => <Country {...args} />,
};
