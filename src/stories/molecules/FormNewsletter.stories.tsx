import type { Meta, StoryObj } from "@storybook/react";
import { Button, Form, InputField } from "primitives";

/**
 * Molecule. Figma calls this "Form Newsletter": one field and its button on
 * a single line. In code it is `Form` with `singleLine`.
 */
const meta: Meta<typeof Form> = {
  component: Form,
  title: "Molecules/Forms",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryFormNewsletter: StoryObj<typeof Form> = {
  name: "Form Newsletter",
  render: () => (
    <Form singleLine onSubmit={(event) => event.preventDefault()}>
      <InputField
        aria-label="Email"
        type="email"
        placeholder="you@example.com"
      />
      <Button type="submit">Submit</Button>
    </Form>
  ),
};
