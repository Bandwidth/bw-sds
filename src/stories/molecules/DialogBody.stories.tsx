import type { Meta, StoryObj } from "@storybook/react";
import {
  Button,
  ButtonGroup,
  Dialog,
  DialogClose,
  DialogDescription,
  DialogTitle,
} from "primitives";

/**
 * Molecule. Figma calls this "Dialog Body": the panel of a dialog with its
 * heading, text, actions and close button. In code it is `Dialog`, shown here
 * without the modal layer. The dialog opened over a page is under
 * Organisms/Dialog.
 */
const meta: Meta<typeof Dialog> = {
  component: Dialog,
  title: "Molecules/Dialog Body",
  parameters: { layout: "centered" },
};
export default meta;

type DialogBodyStoryArgs = {
  type: "card" | "sheet";
  dismissible: boolean;
  heading: string;
  body: string;
};

function DialogBodyExample({
  type,
  dismissible,
  heading,
  body,
}: DialogBodyStoryArgs) {
  return (
    <Dialog type={type}>
      {dismissible && <DialogClose onPress={() => {}} />}
      <DialogTitle>{heading}</DialogTitle>
      <DialogDescription>{body}</DialogDescription>
      <ButtonGroup align="end">
        <Button variant="subtle" onPress={() => {}}>
          Cancel
        </Button>
        <Button onPress={() => {}}>Confirm</Button>
      </ButtonGroup>
    </Dialog>
  );
}

export const StoryDialogBody: StoryObj<DialogBodyStoryArgs> = {
  name: "Dialog Body",
  args: {
    type: "card",
    dismissible: true,
    heading: "Text Heading",
    body: "Body text",
  },
  argTypes: {
    type: { control: "inline-radio", options: ["card", "sheet"] },
    dismissible: { control: "boolean" },
  },
  render: (args) => (
    <div style={{ width: 500 }}>
      <DialogBodyExample {...args} />
    </div>
  ),
};

export const StoryDialogBodyTypes: StoryObj<typeof Dialog> = {
  name: "Dialog Body (all types)",
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 32,
        width: 500,
      }}
    >
      <DialogBodyExample
        type="card"
        dismissible
        heading="Card"
        body="A card dialog sits in the middle of the page."
      />
      <DialogBodyExample
        type="sheet"
        dismissible
        heading="Sheet"
        body="A sheet dialog is attached to the bottom edge and spans the page."
      />
    </div>
  ),
};
