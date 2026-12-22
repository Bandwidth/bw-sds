/**
 * Lighthouse pages. A page is one template filled with the content of one
 * object: it shows what a template looks like with real labels, values and
 * actions. The values here are sample data, and the buttons do nothing; a
 * product page takes its data from the product and keeps the structure.
 */
import { Flex } from "layout";
import {
  AccountPath,
  Button,
  ButtonGroup,
  Country,
  Identifier,
  LinkedIndicator,
  PropertyField,
  StatusBadge,
  Tab,
  TabList,
  Tabs,
  Tag,
  TagKeyValue,
  TextLink,
} from "primitives";
import { ListRow } from "./Molecules";
import { ObjectHeader, SectionCard } from "./Organisms";
import {
  TemplateObjectDetails,
  type TemplateObjectDetailsProps,
} from "./Templates";

/**
 * Figma: "Phone number details" (5010:12160), a page. The Object Details
 * template for one phone number: its attributes, the services on it and the
 * objects it is linked to, with the quick actions beside them.
 */
export type PhoneNumberDetailsProps = Pick<
  TemplateObjectDetailsProps,
  "topNav" | "leftNav"
>;
export function PhoneNumberDetails({
  topNav,
  leftNav,
}: PhoneNumberDetailsProps) {
  return (
    <TemplateObjectDetails
      topNav={topNav}
      leftNav={leftNav}
      header={
        <ObjectHeader
          path={<AccountPath levels={["Acme Corp", "Acme East"]} />}
          actions={
            <ButtonGroup align="end">
              <Button variant="neutral">Move number</Button>
              <Button>Apply package</Button>
            </ButtonGroup>
          }
        >
          <Identifier value="+1 919 555 0142" elementType="h1" />
          <Country code="US" name="United States" />
          <Tag scheme="neutral" variant="secondary">
            Local
          </Tag>
        </ObjectHeader>
      }
      views={
        <Tabs defaultSelectedKey="overview">
          <TabList aria-label="Views">
            <Tab id="overview">Overview</Tab>
            <Tab id="voice">Voice</Tab>
            <Tab id="messaging">Messaging</Tab>
            <Tab id="emergency">Emergency</Tab>
            <Tab id="porting">Porting</Tab>
            <Tab id="insights">Insights</Tab>
          </TabList>
        </Tabs>
      }
      aside={
        <SectionCard title="Quick actions">
          <Button variant="neutral">Move number</Button>
          <Button variant="neutral">Update package</Button>
          <Button variant="neutral">Assign billing group</Button>
          <Button variant="neutral">Edit tags</Button>
        </SectionCard>
      }
    >
      <SectionCard title="Details">
        <dl style={{ margin: 0 }}>
          <Flex wrap gap="800">
            <PropertyField label="Number type" value="Local" />
            <PropertyField label="Rate center" value="Raleigh, NC" />
            <PropertyField label="Activated" value="Mar 4, 2026" />
            <PropertyField
              label="Account"
              value={<AccountPath levels={["Acme Corp", "Acme East"]} />}
            />
            <PropertyField
              label="Requirements"
              value={<StatusBadge status="active" />}
            />
            <PropertyField
              label="Tags"
              value={
                <Flex gap="200">
                  <TagKeyValue tagKey="customer" value="acme" />
                  <TagKeyValue tagKey="region" value="east" />
                </Flex>
              }
            />
          </Flex>
        </dl>
      </SectionCard>
      <SectionCard variant="list" title="Services">
        <ListRow label="Inbound voice" action={<ConfigureButton />}>
          <StatusBadge status="active" />
        </ListRow>
        <ListRow label="Outbound national" action={<ConfigureButton />}>
          <StatusBadge status="active" />
        </ListRow>
        <ListRow label="Outbound international" action={<ConfigureButton />}>
          <StatusBadge status="unavailable" />
        </ListRow>
        <ListRow
          label="Messaging"
          action={<Button size="small">Activate</Button>}
        >
          <StatusBadge status="ready" />
        </ListRow>
        <ListRow label="Emergency" action={<ConfigureButton />}>
          <StatusBadge status="pending" />
        </ListRow>
      </SectionCard>
      <SectionCard variant="list" title="Related">
        <ListRow
          fill="content"
          label="Voice configuration package (VCP)"
          action={<RelatedButton>Change</RelatedButton>}
        >
          <LinkedIndicator state="linked" packageName="US routing VCP" />
        </ListRow>
        <ListRow
          fill="content"
          label="Messaging configuration package (MCP)"
          action={<RelatedButton>Assign</RelatedButton>}
        >
          <LinkedIndicator state="none" />
        </ListRow>
        <ListRow
          fill="content"
          label="Feature packages"
          action={<RelatedButton>Change</RelatedButton>}
        >
          <LinkedIndicator state="linked" packageName="STIR/SHAKEN A" />
        </ListRow>
        <ListRow
          fill="content"
          label="Billing group"
          action={<RelatedButton>Change</RelatedButton>}
        >
          <TextLink href="#">East markup</TextLink>
        </ListRow>
        <ListRow
          fill="content"
          label="Visual Builder flow"
          action={<RelatedButton>Change</RelatedButton>}
        >
          <TextLink href="#">Main IVR</TextLink>
        </ListRow>
        <ListRow
          fill="content"
          label="Messaging campaign"
          action={<RelatedButton>Change</RelatedButton>}
        >
          <TextLink href="#">C3XK9Q2</TextLink>
        </ListRow>
      </SectionCard>
    </TemplateObjectDetails>
  );
}

function ConfigureButton() {
  return (
    <Button size="small" variant="subtle">
      Configure
    </Button>
  );
}

function RelatedButton({ children }: { children: string }) {
  return (
    <Button size="small" variant="subtle">
      {children}
    </Button>
  );
}
