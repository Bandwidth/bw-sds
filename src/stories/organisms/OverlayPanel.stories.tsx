import type { Meta, StoryObj } from "@storybook/react";
import { ListRow, OverlayPanel, type OverlayPanelProps } from "compositions";
import { Flex } from "layout";
import {
  Button,
  DialogModal,
  DialogTrigger,
  MenuPopover,
  PropertyField,
  StatusBadge,
} from "primitives";

/**
 * Organism. The panel of an overlay: a header with the title and a close
 * button, a content slot and a footer slot.
 *
 * - **Side panel**: a quick view of one item next to the page.
 * - **Modal**: a short task or a confirmation.
 * - **Flyout**: a small panel anchored to its trigger.
 *
 * The first two stories show the panel in place. "Opens over the page" shows
 * each type in its overlay.
 */
const meta: Meta<typeof OverlayPanel> = {
  component: OverlayPanel,
  title: "Organisms/Overlay Panel",
  parameters: { layout: "padded" },
};
export default meta;

type PanelType = NonNullable<OverlayPanelProps["type"]>;

const fields = (
  <dl style={{ margin: 0 }}>
    <Flex direction="column" gap="300">
      <PropertyField direction="horizontal" label="Label" value="Value" />
      <PropertyField direction="horizontal" label="Label" value="Value" />
      <PropertyField direction="horizontal" label="Label" value="Value" />
    </Flex>
  </dl>
);

const rows = (
  <div role="list">
    {["one", "two", "three"].map((key) => (
      <ListRow key={key} label="Item title" description="Detail or time">
        <StatusBadge status="active" />
      </ListRow>
    ))}
  </div>
);

function examplePanel(type: PanelType) {
  if (type === "modal") {
    return (
      <OverlayPanel
        type="modal"
        heading="Modal title"
        footer={
          <>
            <Button variant="neutral" slot="close">
              Cancel
            </Button>
            <Button slot="close">Confirm</Button>
          </>
        }
      >
        {fields}
      </OverlayPanel>
    );
  }
  if (type === "flyout") {
    return (
      <OverlayPanel
        type="flyout"
        heading="Flyout title"
        footer={<Button size="small">Primary action</Button>}
      >
        {rows}
      </OverlayPanel>
    );
  }
  return (
    <OverlayPanel
      type="side-panel"
      heading="Item title"
      footer={
        <>
          <Button variant="neutral">Action</Button>
          <Button>Primary action</Button>
        </>
      }
    >
      {fields}
    </OverlayPanel>
  );
}

export const StoryOverlayPanel: StoryObj<{ type: PanelType }> = {
  name: "Overlay Panel",
  args: { type: "side-panel" },
  argTypes: {
    type: { control: "select", options: ["side-panel", "modal", "flyout"] },
  },
  render: ({ type }) => examplePanel(type),
};

export const StoryOverlayPanelAll: StoryObj<typeof OverlayPanel> = {
  name: "Overlay Panel (all types)",
  render: () => (
    <Flex gap="600" wrap>
      {examplePanel("side-panel")}
      {examplePanel("modal")}
      {examplePanel("flyout")}
    </Flex>
  ),
};

export const StoryOverlayPanelOpens: StoryObj<typeof OverlayPanel> = {
  name: "Overlay Panel (opens over the page)",
  render: () => (
    <Flex gap="300">
      <DialogTrigger>
        <Button variant="neutral">Open side panel</Button>
        <DialogModal isDismissable>{examplePanel("side-panel")}</DialogModal>
      </DialogTrigger>
      <DialogTrigger>
        <Button variant="neutral">Open modal</Button>
        <DialogModal isDismissable>{examplePanel("modal")}</DialogModal>
      </DialogTrigger>
      <DialogTrigger>
        <Button variant="neutral">Open flyout</Button>
        <MenuPopover placement="bottom start">
          {examplePanel("flyout")}
        </MenuPopover>
      </DialogTrigger>
    </Flex>
  ),
};
