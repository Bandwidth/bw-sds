import type { Meta, StoryObj } from "@storybook/react";
import {
  DropZone,
  FilterBar,
  ListRow,
  PageHeader,
  SectionCard,
  TemplateLibrary,
} from "compositions";
import { IconMoreHorizontal } from "icons";
import { Flex } from "layout";
import {
  Button,
  ButtonDanger,
  ButtonGroup,
  IconButton,
  MediaChip,
  PropertyField,
  TagKeyValue,
  TextLink,
  TextSmall,
  TextStrong,
} from "primitives";
import { FileTrigger } from "react-aria-components";
import { ShellLeftNav, ShellTopNav } from "./templateShell";

/**
 * Template. Files a customer keeps and reuses, such as media: upload, find,
 * and see where each one is used. Built from `PageHeader`, `FilterBar`,
 * `DropZone`, a `SectionCard` list of `ListRow`s with `MediaChip`s, and a
 * `SectionCard` with the details of the selected file. Placeholder content
 * only; real content belongs on a page.
 *
 * Turn off **Has drop zone** for a read-only library.
 */
const meta: Meta<typeof TemplateLibrary> = {
  component: TemplateLibrary,
  title: "Templates/Library",
  parameters: { layout: "fullscreen" },
};
export default meta;

type StoryArgs = { hasDropZone: boolean };

const files: { key: string; type: "audio" | "document" }[] = [
  { key: "one", type: "audio" },
  { key: "two", type: "audio" },
  { key: "three", type: "document" },
  { key: "four", type: "audio" },
  { key: "five", type: "audio" },
  { key: "six", type: "document" },
];

export const Library: StoryObj<StoryArgs> = {
  args: { hasDropZone: true },
  render: ({ hasDropZone }) => (
    <TemplateLibrary
      topNav={<ShellTopNav />}
      leftNav={<ShellLeftNav />}
      header={
        <PageHeader
          title="Library title"
          subtitle="Item count"
          actions={<Button>Upload</Button>}
        />
      }
      filters={
        <FilterBar
          onOpenFilters={() => {}}
          onClear={() => {}}
          appliedFilters={
            <>
              <TagKeyValue tagKey="column" value="value" onRemove={() => {}} />
              <TagKeyValue tagKey="column" value="value" onRemove={() => {}} />
            </>
          }
        />
      }
      dropZone={
        hasDropZone && (
          <DropZone>
            Drop files here to upload, then give each one an alias, or
            <FileTrigger>
              <Button variant="neutral" size="small">
                Choose files
              </Button>
            </FileTrigger>
          </DropZone>
        )
      }
      details={
        <SectionCard title="Selected item">
          <div>
            <MediaChip alias="Alias" meta="Type · length" />
          </div>
          <dl style={{ margin: 0 }}>
            <Flex direction="column" gap="300">
              {["Alias", "Type", "Length", "Uploaded by"].map((label) => (
                <PropertyField
                  key={label}
                  direction="horizontal"
                  label={label}
                  value="Value"
                />
              ))}
            </Flex>
          </dl>
          <TextStrong>Where it is used</TextStrong>
          {["one", "two", "three"].map((key) => (
            <TextLink key={key} href="#">
              Flow, announcement or record using it
            </TextLink>
          ))}
          <ButtonGroup align="start">
            <Button variant="neutral" size="small">
              Replace
            </Button>
            <Button variant="neutral" size="small">
              Rename
            </Button>
            <ButtonDanger size="small">Delete</ButtonDanger>
          </ButtonGroup>
          <TextSmall>Delete is blocked while the item is in use.</TextSmall>
        </SectionCard>
      }
    >
      <SectionCard variant="list">
        {files.map(({ key, type }) => (
          <ListRow
            key={key}
            leading={
              <MediaChip
                type={type}
                alias="Alias"
                meta={type === "audio" ? "Type · length" : "Type · size"}
              />
            }
            action={
              <IconButton
                aria-label="More actions"
                size="small"
                variant="subtle"
              >
                <IconMoreHorizontal />
              </IconButton>
            }
          >
            <TextSmall>Used in count</TextSmall>
            <TextSmall>Uploaded by, date</TextSmall>
          </ListRow>
        ))}
      </SectionCard>
    </TemplateLibrary>
  ),
};

export const LibraryReadOnly: StoryObj<StoryArgs> = {
  ...Library,
  name: "Library (no drop zone)",
  args: { hasDropZone: false },
};
