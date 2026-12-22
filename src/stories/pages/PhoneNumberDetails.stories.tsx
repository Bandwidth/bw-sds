import type { Meta, StoryObj } from "@storybook/react";
import { PhoneNumberDetails } from "compositions";
import { ShellLeftNav, ShellTopNav } from "../templates/templateShell";

/**
 * Page. The Object Details template filled in for one phone number: details,
 * services, related objects and quick actions. The values are sample data. Use
 * it to see the template with real content; build a product page from
 * `TemplateObjectDetails` and the product's own data.
 */
const meta: Meta<typeof PhoneNumberDetails> = {
  component: PhoneNumberDetails,
  title: "Pages/Phone Number Details",
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof PhoneNumberDetails>;

export const StoryPhoneNumberDetails: Story = {
  name: "Phone Number Details",
  render: () => (
    <PhoneNumberDetails topNav={<ShellTopNav />} leftNav={<ShellLeftNav />} />
  ),
};
