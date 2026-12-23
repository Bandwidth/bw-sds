import type { Meta, StoryObj } from "@storybook/react";
import {
  DataTable,
  DataTableColumn,
  ListRow,
  PageHeader,
  TemplateObjectCollection,
  TemplateOverlay,
  type TemplateOverlayProps,
} from "compositions";
import { IconMoreHorizontal } from "icons";
import { Flex } from "layout";
import {
  Button,
  IconButton,
  PropertyField,
  SelectField,
  SelectItem,
  StatusBadge,
  TableBody,
  TableCell,
  TableColumn,
  TableHead,
  TableRow,
  Text,
  TextSmall,
} from "primitives";
import { useState } from "react";
import { ShellLeftNav, ShellTopNav } from "./templateShell";

/**
 * Template. A page-level layer over the page underneath, built from the
 * `OverlayPanel` organism. Placeholder content only.
 *
 * - **Side panel**: a quick view of one item, on the right edge, with a scrim.
 * - **Modal**: a short task or a confirmation, in the middle, with a scrim.
 * - **Flyout**: a narrow panel at the top right without a scrim, so the page
 *   underneath stays usable.
 *
 * The page underneath is an Object Collection, as in the Figma template. It
 * is not part of `TemplateOverlay`: a page renders the overlay beside its own
 * template. Each story starts open; close it and use the button to reopen.
 */
const meta: Meta<typeof TemplateOverlay> = {
  component: TemplateOverlay,
  title: "Templates/Overlays",
  parameters: { layout: "fullscreen" },
};
export default meta;

type OverlayType = NonNullable<TemplateOverlayProps["type"]>;
type Story = StoryObj<{ type: OverlayType }>;

export const Overlays: Story = {
  argTypes: {
    type: { control: "select", options: ["side-panel", "modal", "flyout"] },
  },
  args: { type: "side-panel" },
  render: ({ type }) => <OverlaysExample key={type} type={type} />,
};
export const OverlaysModal: Story = {
  name: "Overlays (modal)",
  args: { type: "modal" },
  render: ({ type }) => <OverlaysExample type={type} />,
};
export const OverlaysFlyout: Story = {
  name: "Overlays (flyout)",
  args: { type: "flyout" },
  render: ({ type }) => <OverlaysExample type={type} />,
};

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

const panels: Record<
  OverlayType,
  Pick<TemplateOverlayProps, "title" | "children" | "footer">
> = {
  "side-panel": {
    title: "Item title",
    children: fields,
    footer: (
      <>
        <Button variant="neutral">Action</Button>
        <Button>Primary action</Button>
      </>
    ),
  },
  modal: {
    title: "Modal title",
    children: (
      <>
        <Text>One sentence on what this does and what will change.</Text>
        <SelectField label="Label" placeholder="Choose one">
          <SelectItem id="a">Option A</SelectItem>
          <SelectItem id="b">Option B</SelectItem>
        </SelectField>
        <TextSmall>Affects selected count items</TextSmall>
      </>
    ),
    footer: (
      <>
        <Button variant="neutral">Cancel</Button>
        <Button>Confirm</Button>
      </>
    ),
  },
  flyout: {
    title: "Flyout title",
    children: rows,
    footer: <Button size="small">Primary action</Button>,
  },
};

function OverlaysExample({ type }: { type: OverlayType }) {
  const [open, setOpen] = useState(true);
  return (
    <>
      <TemplateObjectCollection
        topNav={<ShellTopNav />}
        leftNav={<ShellLeftNav />}
        header={
          <PageHeader
            title="Collection title"
            subtitle="Item count"
            actions={
              <Button onPress={() => setOpen(true)}>Open overlay</Button>
            }
          />
        }
      >
        <DataTable aria-label="Items">
          <TableHead>
            <DataTableColumn id="one" isRowHeader>
              Column header
            </DataTableColumn>
            <DataTableColumn id="two">Column header</DataTableColumn>
            <DataTableColumn id="three">Column header</DataTableColumn>
            <TableColumn id="more" textValue="More" />
          </TableHead>
          <TableBody>
            {["Item one", "Item two", "Item three", "Item four"].map((name) => (
              <TableRow key={name} id={name}>
                <TableCell>{name}</TableCell>
                <TableCell>Value</TableCell>
                <TableCell>
                  <StatusBadge status="active" />
                </TableCell>
                <TableCell>
                  <IconButton aria-label="More" size="small" variant="subtle">
                    <IconMoreHorizontal />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </DataTable>
      </TemplateObjectCollection>
      <TemplateOverlay
        type={type}
        open={open}
        onDismiss={() => setOpen(false)}
        {...panels[type]}
      />
    </>
  );
}
