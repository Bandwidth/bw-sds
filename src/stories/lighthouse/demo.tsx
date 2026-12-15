import {
  AppNav,
  AppSuite,
  FilterBar,
  FilterDropdown,
  SuiteNav,
} from "compositions";
import { IconHash, IconMessageCircle, IconPhone, IconShield } from "icons";
import {
  ListBoxItem,
  NavigationButton,
  NavigationPill,
  Search,
  StatusBadge,
  TableBody,
  TableCell,
  TableColumn,
  TableHead,
  TableRow,
  Tag,
  TextStrong,
} from "primitives";

/** Sample shell and data shared by the Lighthouse stories. */
export const demoSuiteNav = (
  <SuiteNav
    start={<TextStrong>BW</TextStrong>}
    search={<Search aria-label="Search" placeholder="Search" />}
    end={
      <>
        <NavigationPill href="#">Docs</NavigationPill>
        <NavigationPill href="#">Support</NavigationPill>
        <AppSuite>
          <NavigationButton href="#" icon={<IconHash />}>
            Provisioning
          </NavigationButton>
          <NavigationButton href="#" icon={<IconShield />}>
            Admin
          </NavigationButton>
        </AppSuite>
      </>
    }
  />
);

export const demoAppNav = (
  <AppNav>
    <NavigationButton href="#" icon={<IconHash />} isSelected>
      Inventory
    </NavigationButton>
    <NavigationButton href="#" icon={<IconPhone />}>
      Voice
    </NavigationButton>
    <NavigationButton href="#" icon={<IconMessageCircle />}>
      Messaging
    </NavigationButton>
    <NavigationButton href="#" icon={<IconShield />}>
      Emergency
    </NavigationButton>
  </AppNav>
);

export const demoRows = [
  { number: "+1 919 555 0142", type: "Local", status: "active" },
  { number: "+1 919 555 0143", type: "Local", status: "pending" },
  { number: "+1 800 555 0100", type: "Toll-free", status: "provisioning" },
  { number: "+1 984 555 0199", type: "Local", status: "failed" },
] as const;

export const demoTableContent = (
  <>
    <TableHead>
      <TableColumn isRowHeader>Number</TableColumn>
      <TableColumn>Type</TableColumn>
      <TableColumn>Status</TableColumn>
    </TableHead>
    <TableBody>
      {demoRows.map((row) => (
        <TableRow key={row.number} id={row.number}>
          <TableCell>{row.number}</TableCell>
          <TableCell>{row.type}</TableCell>
          <TableCell>
            <StatusBadge status={row.status} />
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </>
);

export const demoFilterBar = (
  <FilterBar
    appliedFilters={
      <Tag scheme="neutral" variant="secondary" onRemove={() => {}}>
        Status: Active
      </Tag>
    }
  >
    <Search aria-label="Search numbers" placeholder="Search" />
    <FilterDropdown label="Status">
      <ListBoxItem id="active">Active</ListBoxItem>
      <ListBoxItem id="pending">Pending</ListBoxItem>
    </FilterDropdown>
    <FilterDropdown label="Type">
      <ListBoxItem id="local">Local</ListBoxItem>
      <ListBoxItem id="toll-free">Toll-free</ListBoxItem>
    </FilterDropdown>
  </FilterBar>
);
