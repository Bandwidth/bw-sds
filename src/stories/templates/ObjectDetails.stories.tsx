import type { Meta, StoryObj } from "@storybook/react";
import {
  GroupItem,
  ListRow,
  ObjectHeader,
  SectionCard,
  StatusRegion,
  TemplateObjectDetails,
} from "compositions";
import { Flex } from "layout";
import {
  AccountPath,
  Button,
  ButtonGroup,
  Country,
  Identifier,
  LinkedIndicator,
  ProgressBar,
  PropertyField,
  StatusBadge,
  Tab,
  TabList,
  Tabs,
  TagKeyValue,
  TextLink,
} from "primitives";

/**
 * Template. One object and everything about it: attributes, status and the
 * objects it links to. Built from `ObjectHeader`, `StatusRegion`, `Tabs`,
 * `SectionCard`, `GroupItem` and `ListRow`. Placeholder content only, with no
 * object-specific fields; real content belongs on a page. Turn on **Show
 * regions** to outline and number each region. The top nav and left nav are
 * undecided, so the template reserves them as empty slots (dashed outlines).
 */
const meta: Meta<typeof TemplateObjectDetails> = {
  component: TemplateObjectDetails,
  title: "Templates/Object Details",
  parameters: { layout: "fullscreen" },
};
export default meta;

type StoryArgs = { showRegions: boolean; status: boolean; rightRail: boolean };
type Story = StoryObj<StoryArgs>;

export const ObjectDetails: Story = {
  args: { showRegions: false, status: true, rightRail: true },
  render: ({ showRegions, status, rightRail }) => (
    <TemplateObjectDetails
      showRegions={showRegions}
      header={
        <ObjectHeader
          path={<AccountPath levels={["Parent account", "Account"]} />}
          actions={
            <ButtonGroup align="end">
              <Button variant="neutral">Secondary action</Button>
              <Button>Primary action</Button>
            </ButtonGroup>
          }
        >
          <Identifier value="Object identifier" />
          <Country code="XX" name="Country" />
        </ObjectHeader>
      }
      status={
        status && (
          <StatusRegion
            status={<StatusBadge status="pending" />}
            action={<TextLink href="#">View history</TextLink>}
          >
            <ProgressBar aria-label="Progress" value={25} />
          </StatusRegion>
        )
      }
      views={
        <Tabs defaultSelectedKey="overview">
          <TabList aria-label="Views">
            <Tab id="overview">Overview</Tab>
            <Tab id="view-2">View 2</Tab>
            <Tab id="view-3">View 3</Tab>
          </TabList>
        </Tabs>
      }
      aside={
        rightRail && (
          <SectionCard title="Quick actions">
            <Button variant="neutral">Action</Button>
            <Button variant="neutral">Action</Button>
            <Button variant="neutral">Action</Button>
          </SectionCard>
        )
      }
    >
      <SectionCard title="Section title">
        <dl style={{ margin: 0 }}>
          <Flex wrap gap="600">
            <PropertyField label="Label" value="Value" />
            <PropertyField
              label="Label"
              value={<StatusBadge status="active" />}
            />
            <PropertyField
              label="Label"
              value={<TagKeyValue tagKey="key" value="value" />}
            />
          </Flex>
        </dl>
      </SectionCard>
      <SectionCard
        title="Repeating group"
        headerActions={<Button size="small">Add item</Button>}
      >
        <GroupItem
          title="Item title"
          action={<TextLink href="#">Edit</TextLink>}
        >
          <dl style={{ margin: 0 }}>
            <PropertyField label="Label" value="Value" />
          </dl>
        </GroupItem>
        <GroupItem
          title="Item title"
          action={<TextLink href="#">Edit</TextLink>}
        >
          <dl style={{ margin: 0 }}>
            <PropertyField label="Label" value="Value" />
          </dl>
        </GroupItem>
      </SectionCard>
      <SectionCard variant="list" title="Related objects">
        <ListRow
          label="Related object type"
          action={
            <Button size="small" variant="subtle">
              Change
            </Button>
          }
        >
          <LinkedIndicator state="linked" packageName="Package name" />
        </ListRow>
        <ListRow
          label="Related object type"
          action={
            <Button size="small" variant="subtle">
              Assign
            </Button>
          }
        >
          <LinkedIndicator state="none" />
        </ListRow>
      </SectionCard>
    </TemplateObjectDetails>
  ),
};
