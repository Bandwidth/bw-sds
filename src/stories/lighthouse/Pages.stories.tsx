import type { Meta, StoryObj } from "@storybook/react";
import { PhoneNumberDetails } from "compositions";
import { demoAppNav, demoSuiteNav } from "./demo";

const meta: Meta<typeof PhoneNumberDetails> = {
  component: PhoneNumberDetails,
  title: "Pages/Phone Number Details",
  parameters: { layout: "fullscreen" },
};
export default meta;

export const StoryPhoneNumberDetails: StoryObj<typeof PhoneNumberDetails> = {
  name: "Phone Number Details",
  args: { number: "+1 919 555 0142" },
  render: (args) => (
    <PhoneNumberDetails {...args} suiteNav={demoSuiteNav} appNav={demoAppNav} />
  ),
};
