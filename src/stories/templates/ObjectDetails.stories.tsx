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
import { IconAlertTriangle, IconInfo, IconMoreHorizontal } from "icons";
import { Flex } from "layout";
import {
  AccountPath,
  Button,
  ButtonDanger,
  ButtonGroup,
  Country,
  IconButton,
  Identifier,
  LinkedIndicator,
  Notification,
  ProgressBar,
  PropertyField,
  Search,
  SelectField,
  SelectItem,
  Skeleton,
  StatusBadge,
  Tab,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TabList,
  Tabs,
  Tag,
  TagKeyValue,
  Text,
  TextLink,
  TextSmall,
  TextStrong,
} from "primitives";
import {
  Annotated,
  Placeholder,
  ShellLeftNav,
  ShellTopNav,
} from "./templateShell";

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

const states: State[] = [
  "default",
  "provisioning",
  "provisioning-failed",
  "loading",
  "error",
];
const defaults: StoryArgs = {
  state: "default",
  showAnnotations: true,
  hasStatusRegion: true,
  hasNotification: false,
  hasFocusedViews: true,
  hasMoreViews: true,
  hasCountryView: true,
  hasWidgets: true,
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
/**
 * Provisioning did not finish. The status region shows Failed and the reason,
 * an alert says what to do and holds the button that tries again, and the
 * content stays dimmed and locked as it is while provisioning.
 */
export const ObjectDetailsProvisioningFailed: Story = {
  name: "Object Details (provisioning failed)",
  args: { ...defaults, state: "provisioning-failed" },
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
  name: "Object Details (action bar, no widgets)",
  args: { ...defaults, hasActionBar: true, hasWidgets: false },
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
  const isFailed = state === "provisioning-failed";
  const isLocked = isProvisioning || isFailed;
  if (state === "error") {
    return (
      <TemplateObjectDetails
        topNav={<ShellTopNav />}
        leftNav={<ShellLeftNav />}
        state="error"
        header={null}
      >
        <EmptyState
          message="This page could not be loaded"
          details="Try again. If it keeps failing, contact support."
          actions={
            <>
              <Button>Try again</Button>
              <TextLink href="#">Go back</TextLink>
            </>
          }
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
              <Button variant="neutral" isDisabled={isLocked}>
                Secondary action
              </Button>
              <Button isDisabled={isLocked}>Primary action</Button>
            </ButtonGroup>
          }
        >
          {state === "loading" ? (
            <>
              <Flex gap="400">
                <Skeleton style={{ height: "1rem", width: "13.75rem" }} />
                <Skeleton style={{ height: "1rem", width: "7.5rem" }} />
                <Skeleton style={{ height: "1rem", width: "5rem" }} />
              </Flex>
            </>
          ) : (
            <>
              <Identifier value="Object identifier" elementType="h1" />
              <Country code="XX" name="Country" />
              <Tag scheme="neutral" variant="secondary">
                Type
              </Tag>
            </>
          )}
        </ObjectHeader>
      }
      status={
        hasStatusRegion && (
          <StatusRegion
            status={
              <StatusBadge
                status={
                  isFailed
                    ? "failed"
                    : isProvisioning
                      ? "provisioning"
                      : "pending"
                }
              />
            }
            action={<TextLink href="#">View history</TextLink>}
          >
            {isFailed ? (
              <ProgressBar
                aria-label="Progress"
                value={13}
                state="failed"
                status="Provisioning failed. Nothing was changed. Try again, or contact support if it keeps failing."
              />
            ) : (
              <ProgressBar
                aria-label="Progress"
                value={25}
                status="Provisioning messaging…"
              />
            )}
          </StatusRegion>
        )
      }
      notification={
        isFailed ? (
          <Notification variant="alert" icon={<IconInfo size="20" />}>
            <TextStrong>Provisioning failed</TextStrong>
            <Text>
              Say why it failed and what to do next. Settings that depend on
              this service stay locked until provisioning succeeds.
            </Text>
            <ButtonDanger size="small" onPress={() => {}}>
              Try again
            </ButtonDanger>
          </Notification>
        ) : isProvisioning ? (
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
                  <Tab id="view-4">View 4</Tab>
                  <Tab id="view-5">View 5</Tab>
                  <Tab id="view-6">View 6</Tab>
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
            <Placeholder
              minHeight="8.875rem"
              background="var(--sds-color-background-default-default)"
            >
              Widgets
            </Placeholder>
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
      <Annotated
        note={
          showAnnotations &&
          "ATTRIBUTES SECTION · core content from the object map."
        }
      >
        <SectionCard title="Section title">
          <dl style={{ margin: 0 }}>
            <Flex wrap gap="600">
              <PropertyField label="Label" value="Value" />
              <PropertyField label="Label" value="Value" />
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
      </Annotated>
      <Annotated
        note={
          showAnnotations &&
          "OPTIONAL · REPEATING GROUPS · for content that repeats, like a customer profile's contacts and addresses."
        }
      >
        <SectionCard
          title="Section title"
          headerActions={
            <Button size="small" variant="neutral">
              Add item
            </Button>
          }
        >
          <Flex gap="400">
            {["one", "two"].map((key) => (
              <GroupItem
                key={key}
                title="Item title"
                action={<TextLink href="#">Edit</TextLink>}
                style={{ flex: 1 }}
              >
                <dl style={{ margin: 0 }}>
                  <Flex direction="column" gap="200">
                    <PropertyField
                      direction="horizontal"
                      label="Label"
                      value="Value"
                    />
                    <PropertyField
                      direction="horizontal"
                      label="Label"
                      value="Value"
                    />
                  </Flex>
                </dl>
              </GroupItem>
            ))}
          </Flex>
        </SectionCard>
      </Annotated>
      <Annotated
        note={
          showAnnotations &&
          "RELATIONSHIP PANEL · MODE A: SINGLE LINK · one related item each (number to VCP, billing group, flow). Can be empty, e.g. customer profiles have none."
        }
      >
        <SectionCard variant="list" title="Related objects">
          {(["linked", "none", "linked"] as const).map((linkState, index) => (
            <ListRow
              key={index}
              fill="content"
              label={<TextSmall>Related object type</TextSmall>}
              action={
                <Button size="small" variant="subtle">
                  {linkState === "none" ? "Assign" : "Change"}
                </Button>
              }
            >
              <LinkedIndicator state={linkState} packageName="Package name" />
            </ListRow>
          ))}
        </SectionCard>
      </Annotated>
      <Annotated
        note={
          showAnnotations &&
          "RELATIONSHIP PANEL · MODE B: EMBEDDED COLLECTION · many related items (VCP to its numbers, GAN to its SANs). A small Collection template inside the panel, with override states and a warning before a linked update."
        }
      >
        <SectionCard
          title="Related collection"
          subHeading="Used by count"
          headerActions={
            <Button size="small" variant="neutral">
              Assign items
            </Button>
          }
        >
          <Notification variant="alert" icon={<IconAlertTriangle size="20" />}>
            <TextStrong>Warning title</TextStrong>
            <Text>
              Changes here update every linked item. Overridden items are not
              affected.
            </Text>
          </Notification>
          <Search aria-label="Search" placeholder="Search" />
          <DataTable aria-label="Related items" selectionMode="multiple">
            <TableHead>
              <DataTableColumn id="one" allowsSorting isRowHeader>
                Column header
              </DataTableColumn>
              <DataTableColumn id="two" allowsSorting>
                Column header
              </DataTableColumn>
              <DataTableColumn id="three" allowsSorting>
                Column header
              </DataTableColumn>
            </TableHead>
            <TableBody>
              {(["linked", "overridden", "linked"] as const).map(
                (linkState, index) => (
                  <TableRow key={index} id={`item-${index}`}>
                    <TableCell>
                      <TextLink href="#">Item name</TextLink>
                    </TableCell>
                    <TableCell>
                      <LinkedIndicator
                        state={linkState}
                        packageName="Package name"
                      />
                    </TableCell>
                    <TableCell>
                      <StatusBadge status="active" />
                    </TableCell>
                  </TableRow>
                ),
              )}
            </TableBody>
          </DataTable>
          <TextLink href="#">View all in collection</TextLink>
        </SectionCard>
      </Annotated>
    </TemplateObjectDetails>
  );
}
