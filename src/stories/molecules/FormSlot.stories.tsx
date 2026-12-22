import type { Meta, StoryObj } from "@storybook/react";
import { FormBox } from "compositions";
import {
  Button,
  ButtonGroup,
  InputField,
  SwitchField,
  Text,
  TextStrong,
} from "primitives";

/**
 * Molecule. Figma calls this "Form (Slot)": the bordered form box with an
 * open slot instead of a fixed set of fields. In code it is `FormBox`, whose
 * children are the slot: anything can go in, and each child takes the full
 * width with the form's gap between them.
 */
const meta: Meta<typeof FormBox> = {
  component: FormBox,
  title: "Molecules/Forms",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryFormSlot: StoryObj<typeof FormBox> = {
  name: "Form (Slot)",
  render: () => (
    <FormBox
      onSubmit={(event) => event.preventDefault()}
      style={{ minWidth: 320 }}
    >
      <div>
        <TextStrong>Notifications</TextStrong>
        <Text>Any content can sit in the slot, not only fields.</Text>
      </div>
      <InputField label="Email" type="email" />
      <SwitchField label="Weekly summary" defaultSelected />
      <ButtonGroup align="justify">
        <Button type="submit">Save</Button>
      </ButtonGroup>
    </FormBox>
  ),
};

export const StoryFormSlotEmpty: StoryObj<typeof FormBox> = {
  name: "Form (Slot), one child",
  render: () => (
    <FormBox
      onSubmit={(event) => event.preventDefault()}
      style={{ minWidth: 320 }}
    >
      <Text>Slot</Text>
    </FormBox>
  ),
};
