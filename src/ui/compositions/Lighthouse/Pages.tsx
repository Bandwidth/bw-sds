/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * This page did not exist in code. It was built from the Pages section on the
 * Atomic page of the SDS Figma file so that Code Connect has something to map
 * to. It is the Object Details template filled with sample phone number data.
 * Check it against the orange "Built by Claude: check these" section on the
 * Atomic page, then remove this notice.
 */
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
  type StatusBadgeProps,
} from "primitives";
import { ReactNode } from "react";
import "./lighthouse.css";
import { ListRow } from "./Molecules";
import { ObjectHeader, SectionCard } from "./Organisms";
import { TemplateObjectDetails } from "./Templates";

export type PhoneNumberService = {
  name: string;
  status: NonNullable<StatusBadgeProps["status"]>;
};
export type PhoneNumberRelationship = {
  name: string;
  /** Name of the linked package. Leave empty for "No package". */
  packageName?: string;
  /** For plain links (billing group, flow, campaign) instead of a package. */
  link?: { label: string; href: string };
};

const account = [
  { label: "Acme Corp", href: "#" },
  { label: "Acme East", href: "#" },
];
const defaultServices: PhoneNumberService[] = [
  { name: "Inbound voice", status: "active" },
  { name: "Outbound national", status: "active" },
  { name: "Outbound international", status: "not-available" },
  { name: "Messaging", status: "ready-to-activate" },
  { name: "Emergency", status: "pending" },
];
const defaultRelationships: PhoneNumberRelationship[] = [
  { name: "Voice configuration package (VCP)", packageName: "US routing VCP" },
  { name: "Messaging configuration package (MCP)" },
  { name: "Feature packages", packageName: "STIR/SHAKEN A" },
  { name: "Billing group", link: { label: "East markup", href: "#" } },
  { name: "Visual Builder flow", link: { label: "Main IVR", href: "#" } },
  { name: "Messaging campaign", link: { label: "C3XK9Q2", href: "#" } },
];

/** Figma: "Phone number details" (5010:12160). */
export type PhoneNumberDetailsProps = {
  suiteNav?: ReactNode;
  appNav?: ReactNode;
  number?: string;
  numberType?: string;
  rateCenter?: string;
  activated?: string;
  services?: PhoneNumberService[];
  relationships?: PhoneNumberRelationship[];
  tags?: { key: string; value: string }[];
};
export function PhoneNumberDetails({
  suiteNav,
  appNav,
  number = "+1 919 555 0142",
  numberType = "Local",
  rateCenter = "Raleigh, NC",
  activated = "Mar 4, 2026",
  services = defaultServices,
  relationships = defaultRelationships,
  tags = [
    { key: "env", value: "prod" },
    { key: "team", value: "support" },
  ],
}: PhoneNumberDetailsProps) {
  return (
    <TemplateObjectDetails
      suiteNav={suiteNav}
      appNav={appNav}
      header={
        <ObjectHeader
          path={<AccountPath levels={account} />}
          actions={
            <ButtonGroup align="end">
              <Button variant="neutral">Move number</Button>
              <Button>Apply package</Button>
            </ButtonGroup>
          }
        >
          <Identifier value={number} />
          <Country code="US" name="United States" showName />
          <Tag scheme="neutral" variant="secondary">
            {numberType}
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
          <div className="quick-actions">
            <Button variant="neutral">Move number</Button>
            <Button variant="neutral">Update package</Button>
            <Button variant="neutral">Assign billing group</Button>
            <Button variant="neutral">Edit tags</Button>
          </div>
        </SectionCard>
      }
    >
      <SectionCard title="Details">
        <div className="details-grid">
          <PropertyField label="Number type">{numberType}</PropertyField>
          <PropertyField label="Rate center">{rateCenter}</PropertyField>
          <PropertyField label="Activated">{activated}</PropertyField>
          <PropertyField label="Account">
            <AccountPath levels={account} />
          </PropertyField>
          <PropertyField label="Requirements">
            <StatusBadge status="active" />
          </PropertyField>
          <PropertyField label="Tags">
            <span className="details-grid-tags">
              {tags.map((t) => (
                <TagKeyValue key={t.key} tagKey={t.key} value={t.value} />
              ))}
            </span>
          </PropertyField>
        </div>
      </SectionCard>
      <SectionCard variant="list" title="Services">
        {services.map((s) => (
          <ListRow
            key={s.name}
            label={s.name}
            action={
              s.status === "ready-to-activate" ? (
                <Button size="small">Activate</Button>
              ) : (
                <Button size="small" variant="subtle">
                  Configure
                </Button>
              )
            }
          >
            <StatusBadge status={s.status} />
          </ListRow>
        ))}
      </SectionCard>
      <SectionCard variant="list" title="Related">
        {relationships.map((r) => (
          <ListRow
            key={r.name}
            label={r.name}
            action={
              <Button size="small" variant="subtle">
                {r.link || r.packageName ? "Change" : "Assign"}
              </Button>
            }
          >
            {r.link ? (
              <TextLink href={r.link.href}>{r.link.label}</TextLink>
            ) : (
              <LinkedIndicator
                state={r.packageName ? "linked" : "none"}
                packageName={r.packageName}
              />
            )}
          </ListRow>
        ))}
      </SectionCard>
    </TemplateObjectDetails>
  );
}
