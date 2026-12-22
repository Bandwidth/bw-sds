import { Meta, StoryObj } from "@storybook/react";
import { FormAddress, FormBox } from "compositions";
import { Button, ButtonGroup, CheckboxField, InputField } from "primitives";

const meta: Meta<typeof FormBox> = {
  component: FormBox,
  title: "Molecules/Forms",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryFormBox: StoryObj<typeof FormBox> = {
  name: "Forms",
  render: (args) => (
    <FormBox {...args} onSubmit={() => {}}>
      <InputField label="Email" />
      <InputField label="Password" />
      <CheckboxField label="Label" description="Description" />
      <ButtonGroup align="justify">
        <Button onPress={() => {}} variant="primary">
          Register
        </Button>
      </ButtonGroup>
    </FormBox>
  ),
};

export const StoryFormAddress: StoryObj<typeof FormAddress> = {
  name: "Form Address",
  args: {
    legend: "Address",
    submitLabel: "Save address",
    states: [
      { id: "NC", name: "North Carolina" },
      { id: "NY", name: "New York" },
      { id: "TX", name: "Texas" },
    ],
  },
  render: (args) => (
    <div style={{ width: 320 }}>
      <FormAddress {...args} onSubmit={(e) => e.preventDefault()} />
    </div>
  ),
};
