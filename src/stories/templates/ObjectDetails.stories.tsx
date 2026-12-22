import type { Meta, StoryObj } from "@storybook/react";
import {
  ActionBar,
  DataTable,
  DataTableColumn,
  EmptyState,
  GroupItem,
  ListRow,
  ObjectHeader,
  SectionCard,
  StatusRegion,
  TemplateObjectDetails,
  type TemplateObjectDetailsProps,
} from "compositions";
import { IconInfo, IconMoreHorizontal } from "icons";
import { Flex } from "layout";
import {
  AccountPath,
  Button,
  ButtonGroup,
  Country,
  IconButton,
  Identifier,
  LinkedIndicator,
  Notification,
  ProgressBar,
  PropertyField,
  SelectField,
  SelectItem,
  StatusBadge,
  Tab,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TabList,
  Tabs,
  TagKeyValue,
  Text,
  TextLink,
  TextStrong,
} from "primitives";
import { Placeholder, ShellLeftNav, ShellTopNav } from "./templateShell";

/**
 * Template. One object and everything about it: attributes, status and the
 * objects it links to. Built from `ObjectHeader`, `StatusRegion`, `Tabs`,
 * `SectionCard`, `GroupItem` and `ListRow`, inside the `TopNav` and `LeftNav`
 * shell. Placeholder content only, with no object-specific fields; real
 * content belongs on a page.
 *
 * The controls are the properties of the Figma template. **Show annotations**
 * outlines and numbers each region. **Has action bar** is off: editing is save
 * as you go, and the bar is only for a page that is edited as a whole.
 */
const meta: Meta<typeof TemplateObjectDetails> = {
  component: TemplateObjectDetails,
  title: "Templates/Object Details",
  parameters: { layout: "fullscreen" },
};
export default meta;

type State = NonNullable<TemplateObjectDetailsProps["state"]>;
type StoryArgs = {
  state: State;
  showAnnotations: boolean;
  hasStatusRegion: boolean;
  hasNotification: boolean;
  hasFocusedViews: boolean;
  hasMoreViews: boolean;
  hasCountryView: boolean;
  hasWidgets: boolean;
  hasRightRail: boolean;
  hasActionBar: boolean;
};
type Story = StoryObj<StoryArgs>;

const states: State[] = ["default", "provisioning", "loading", "error"];
const defaults: StoryArgs = {
  state: "default",
  showAnnotations: false,
  hasStatusRegion: true,
  hasNotification: false,
  hasFocusedViews: true,
  hasMoreViews: true,
  hasCountryView: true,
  hasWidgets: false,
  hasRightRail: true,
  hasActionBar: false,
};

export const ObjectDetails: Story = {
  argTypes: { state: { control: "select", options: states } },
  args: defaults,
  render: (args) => <ObjectDetailsExample {...args} />,
};
export const ObjectDetailsProvisioning: Story = {
  name: "Object Details (provisioning)",
  args: { ...defaults, state: "provisioning" },
  render: (args) => <ObjectDetailsExample {...args} />,
};
export const ObjectDetailsLoading: Story = {
  name: "Object Details (loading)",
  args: { ...defaults, state: "loading" },
  render: (args) => <ObjectDetailsExample {...args} />,
};
export const ObjectDetailsError: Story = {
  name: "Object Details (error)",
  args: { ...defaults, state: "error" },
  render: (args) => <ObjectDetailsExample {...args} />,
};
export const ObjectDetailsActionBar: Story = {
  name: "Object Details (action bar and widgets)",
  args: { ...defaults, hasActionBar: true, hasWidgets: true },
  render: (args) => <ObjectDetailsExample {...args} />,
};

function ObjectDetailsExample({
  state,
  showAnnotations,
  hasStatusRegion,
  hasNotification,
  hasFocusedViews,
  hasMoreViews,
  hasCountryView,
  hasWidgets,
  hasRightRail,
  hasActionBar,
}: StoryArgs) {
  const isProvisioning = state === "provisioning";
  if (state === "error") {
    return (
      <TemplateObjectDetails
        topNav={<ShellTopNav />}
        leftNav={<ShellLeftNav />}
        state="error"
        header={null}
      >
        <EmptyState
          heading="Could not load this item"
          subheading="What went wrong, and what to do about it."
          actions={<Button variant="neutral">Try again</Button>}
        />
      </TemplateObjectDetails>
    );
  }
  return (
    <TemplateObjectDetails
      topNav={<ShellTopNav />}
      leftNav={<ShellLeftNav />}
      state={state}
      showRegions={showAnnotations}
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
        hasStatusRegion && (
          <StatusRegion
            status={
              <StatusBadge
                status={isProvisioning ? "provisioning" : "pending"}
              />
            }
            action={<TextLink href="#">View history</TextLink>}
          >
            <ProgressBar aria-label="Progress" value={25} />
          </StatusRegion>
        )
      }
      notification={
        isProvisioning ? (
          <Notification variant="message" icon={<IconInfo size="20" />}>
            <TextStrong>Some settings are unavailable</TextStrong>
            <Text>
              Settings that depend on this service unlock when provisioning is
              done.
            </Text>
          </Notification>
        ) : (
          hasNotification && (
            <Notification
              isDismissible
              variant="message"
              icon={<IconInfo size="20" />}
            >
              <TextStrong>Title</TextStrong>
              <Text>Body text.</Text>
              <Button size="small">Button</Button>
            </Notification>
          )
        )
      }
      views={
        hasFocusedViews && (
          <Flex alignPrimary="space-between" alignSecondary="center" gap="400">
            <Flex alignSecondary="center" gap="400">
              <Tabs defaultSelectedKey="overview">
                <TabList aria-label="Views">
                  <Tab id="overview">Overview</Tab>
                  <Tab id="view-2">View 2</Tab>
                  <Tab id="view-3">View 3</Tab>
                </TabList>
              </Tabs>
              {hasMoreViews && (
                <IconButton
                  aria-label="More views"
                  size="small"
                  variant="subtle"
                >
                  <IconMoreHorizontal />
                </IconButton>
              )}
            </Flex>
            {hasCountryView && (
              <div style={{ flex: "none", width: "12.5rem" }}>
                <SelectField
                  aria-label="Country view"
                  placeholder="Country view"
                >
                  <SelectItem id="all">All countries</SelectItem>
                  <SelectItem id="xx">Country</SelectItem>
                </SelectField>
              </div>
            )}
          </Flex>
        )
      }
      widgets={
        hasWidgets && (
          <div style={{ flex: 1 }}>
            <Placeholder minHeight="8.875rem">Widgets</Placeholder>
          </div>
        )
      }
      aside={
        hasRightRail && (
          <SectionCard title="Quick actions">
            <Button variant="neutral">Action</Button>
            <Button variant="neutral">Action</Button>
            <Button variant="neutral">Action</Button>
          </SectionCard>
        )
      }
      actionBar={
        hasActionBar && (
          <ActionBar
            start={<Button variant="neutral">Cancel</Button>}
            end={<Button>Save</Button>}
          />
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
      <SectionCard
        title="Related collection"
        headerActions={<Button size="small">Add item</Button>}
      >
        <DataTable aria-label="Related items">
          <TableHead>
            <DataTableColumn id="one" isRowHeader>
              Column header
            </DataTableColumn>
            <DataTableColumn id="two">Column header</DataTableColumn>
            <DataTableColumn id="three">Column header</DataTableColumn>
          </TableHead>
          <TableBody>
            {["Item one", "Item two", "Item three"].map((name) => (
              <TableRow key={name} id={name}>
                <TableCell>{name}</TableCell>
                <TableCell>Value</TableCell>
                <TableCell>
                  <StatusBadge status="active" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </DataTable>
      </SectionCard>
    </TemplateObjectDetails>
  );
}
