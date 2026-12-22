import type { Meta, StoryObj } from "@storybook/react";
import {
  Card,
  CatalogGroup,
  FilterBar,
  ListRow,
  PageHeader,
  SectionCard,
  TemplateCatalog,
} from "compositions";
import { IconDownload, IconInfo } from "icons";
import {
  Button,
  ButtonGroup,
  IconButton,
  StatusBadge,
  Tab,
  TabList,
  Tabs,
  TagKeyValue,
  TextContentHeading,
  TextSmall,
} from "primitives";
import { ShellLeftNav, ShellTopNav } from "./templateShell";

/**
 * Template. Things a customer can pick and run, such as reports, in groups by
 * category, with the recent runs below. Built from `PageHeader`, `Tabs`,
 * `FilterBar`, `CatalogGroup`s of `Card`s and a `SectionCard` list of
 * `ListRow`s. Placeholder content only; real content belongs on a page.
 *
 * Turn off **Has tabs** for a catalog with one view.
 */
const meta: Meta<typeof TemplateCatalog> = {
  component: TemplateCatalog,
  title: "Templates/Catalog",
  parameters: { layout: "fullscreen" },
};
export default meta;

type StoryArgs = { hasTabs: boolean };

const runs: { key: string; status: "ready" | "pending" | "failed" }[] = [
  { key: "one", status: "ready" },
  { key: "two", status: "pending" },
  { key: "three", status: "failed" },
];

export const Catalog: StoryObj<StoryArgs> = {
  args: { hasTabs: true },
  render: ({ hasTabs }) => (
    <TemplateCatalog
      topNav={<ShellTopNav />}
      leftNav={<ShellLeftNav />}
      header={
        <PageHeader
          title="Catalog title"
          subtitle="What this catalog offers"
          actions={<Button variant="neutral">Schedule</Button>}
        />
      }
      tabs={
        hasTabs && (
          <Tabs defaultSelectedKey="catalog">
            <TabList aria-label="Views">
              <Tab id="catalog">Catalog</Tab>
              <Tab id="scheduled">Scheduled</Tab>
              <Tab id="history">History</Tab>
            </TabList>
          </Tabs>
        )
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
      recent={
        <SectionCard variant="list" title="Recent runs">
          {runs.map(({ key, status }) => (
            <ListRow
              key={key}
              label="Item name"
              action={
                <IconButton aria-label="Download" size="small" variant="subtle">
                  <IconDownload />
                </IconButton>
              }
            >
              <TextSmall>Scope</TextSmall>
              <TextSmall>Run by, date</TextSmall>
              <StatusBadge status={status} />
            </ListRow>
          ))}
        </SectionCard>
      }
    >
      {["one", "two"].map((group) => (
        <CatalogGroup key={group} title="Category title">
          {["a", "b", "c"].map((item) => (
            <Card
              key={item}
              asset={<IconInfo size="32" />}
              padding="600"
              variant="stroke"
            >
              <TextContentHeading
                heading="Item name"
                subheading="What it covers and how often it runs"
              />
              <ButtonGroup align="start">
                <Button variant="neutral">Run</Button>
              </ButtonGroup>
            </Card>
          ))}
        </CatalogGroup>
      ))}
    </TemplateCatalog>
  ),
};

export const CatalogOneView: StoryObj<StoryArgs> = {
  ...Catalog,
  name: "Catalog (no tabs)",
  args: { hasTabs: false },
};
