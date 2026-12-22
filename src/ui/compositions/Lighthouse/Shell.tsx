/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * The shell regions of the Lighthouse templates, built from the Atomic page
 * of the bw-sds Figma file: the top nav and the left nav (Organisms section)
 * and the app suite switcher that sits in the top nav (Molecules section).
 * Each export names its Figma component.
 *
 * The navigation items are passed as data (`items`), the way Alloy's MainNav
 * and AdminNav take them, not as child components.
 */
import clsx from "clsx";
import { IconLayers } from "icons";
import {
  IconButton,
  Navigation,
  NavigationButton,
  NavigationPill,
} from "primitives";
import { ComponentPropsWithoutRef, ReactNode } from "react";
import {
  Dialog as RACDialog,
  DialogTrigger as RACDialogTrigger,
  Popover as RACPopover,
  type DialogTriggerProps as RACDialogTriggerProps,
} from "react-aria-components";
import "./shell.css";

/**
 * One navigation item of the shell. The shape follows Alloy's
 * `NavItemInterface` (`label`, `icon`, `to`), with two differences: `icon`
 * is an icon element, because bw-sds icons are components and not names, and
 * the current item is marked with `isSelected`, because bw-sds has no router
 * to work it out from.
 */
export type NavItem = {
  /** Text of the item. */
  label: string;
  /** Icon element, e.g. `<IconStar size="24" />`. */
  icon?: ReactNode;
  /** Where the item goes. With `to` the item is a link, without it a button. */
  to?: string;
  /** Marks the item of the current page or app. */
  isSelected?: boolean;
  isDisabled?: boolean;
  /** Called when the item is pressed. */
  onPress?: () => void;
};

function navItemKey(item: NavItem) {
  return item.to ?? item.label;
}

/** A NavigationButton (direction column, size small) for one item. */
function NavItemButton({ item }: { item: NavItem }) {
  const shared = {
    "aria-current": item.isSelected ? ("page" as const) : undefined,
    icon: item.icon,
    isDisabled: item.isDisabled,
    isSelected: item.isSelected,
    onPress: item.onPress,
    size: "small" as const,
  };
  return item.to === undefined ? (
    <NavigationButton {...shared}>{item.label}</NavigationButton>
  ) : (
    <NavigationButton {...shared} href={item.to}>
      {item.label}
    </NavigationButton>
  );
}

/** A NavigationPill for one item. */
function NavItemPill({ item }: { item: NavItem }) {
  const shared = {
    "aria-current": item.isSelected ? ("page" as const) : undefined,
    isDisabled: item.isDisabled,
    isSelected: item.isSelected,
    onPress: item.onPress,
  };
  return item.to === undefined ? (
    <NavigationPill {...shared}>{item.label}</NavigationPill>
  ) : (
    <NavigationPill {...shared} href={item.to}>
      {item.label}
    </NavigationPill>
  );
}

/**
 * Figma: "Top nav/Default" (5010:10941). The bar across the top of every
 * page. At the start, the logo and the account Select; in the middle, the
 * global Search; at the end, the signed-in user and the AppSuite switcher.
 * It goes in the `topNav` slot of a template.
 *
 * Alloy: AdminNav. `items` and `logoSlot` are its props. Figma draws no
 * navigation items in the top nav today, so `items` is empty by default;
 * when passed they show as navigation pills at the end of the bar, where
 * Figma has its Navigation Pill List.
 */
export type TopNavProps = Omit<ComponentPropsWithoutRef<"div">, "children"> & {
  /** Navigation items, shown as pills at the end of the bar. */
  items?: NavItem[];
  /** Replaces the default logo mark. Usually a link to the home page. */
  logoSlot?: ReactNode;
  /** The account Select, e.g. "Select SAN". */
  account?: ReactNode;
  /** The global Search. */
  search?: ReactNode;
  /** Accessible name of the navigation that holds `items`. */
  itemsLabel?: string;
  /** End of the bar: the user's Avatar and the AppSuite. */
  children?: ReactNode;
};
export function TopNav({
  items,
  logoSlot,
  account,
  search,
  itemsLabel = "Main",
  className,
  children,
  ...props
}: TopNavProps) {
  return (
    <div {...props} className={clsx(className, "top-nav")}>
      <div className="top-nav-start">
        {logoSlot !== undefined ? logoSlot : <TopNavLogoMark />}
        {account}
      </div>
      {search && <div className="top-nav-search">{search}</div>}
      <div className="top-nav-end">
        {items && items.length > 0 && (
          <Navigation aria-label={itemsLabel}>
            {items.map((item) => (
              <NavItemPill key={navItemKey(item)} item={item} />
            ))}
          </Navigation>
        )}
        {children}
      </div>
    </div>
  );
}

/** The placeholder mark Figma draws in the top nav until there is a logo. */
function TopNavLogoMark() {
  return (
    <span className="top-nav-logo-mark" role="img" aria-label="Bandwidth">
      BW
    </span>
  );
}

/**
 * Figma: "Left nav" (5026:12859). The narrow rail down the left of a page,
 * with one navigation button per section of the current app. `app` sets the
 * surface, so the three apps can be told apart: Provisioning, Admin and
 * BW Admin. It goes in the `leftNav` slot of a template.
 *
 * Alloy: MainNav. `items` is its prop, and `children` is custom content
 * after the items, as in MainNav.
 */
export type LeftNavProps = ComponentPropsWithoutRef<"nav"> & {
  app?: "provisioning" | "admin" | "bw-admin";
  /** The sections of the app, the current one with `isSelected`. */
  items?: NavItem[];
  /** Custom content after the items. */
  children?: ReactNode;
};
export function LeftNav({
  app = "provisioning",
  items,
  className,
  children,
  ...props
}: LeftNavProps) {
  return (
    <nav
      aria-label="Sections"
      {...props}
      className={clsx(className, "left-nav", `left-nav-${app}`)}
    >
      {items?.map((item) => (
        <NavItemButton key={navItemKey(item)} item={item} />
      ))}
      {children}
    </nav>
  );
}

/**
 * Figma: "App suite" (5010:11162). The app switcher of the top nav: an icon
 * button that opens a panel with one navigation button per app, two to a
 * row. Figma "Open" is `isOpen` (or `defaultOpen`).
 *
 * The apps are passed as `items`, like the other shell navigation. Figma's
 * "Menu content" slot is the children: use it for content that is not a
 * plain list of apps.
 */
export type AppSuiteProps = Omit<RACDialogTriggerProps, "children"> & {
  /** Accessible name of the button and of the panel it opens. */
  label?: string;
  /** The apps, the current one with `isSelected`. */
  items?: NavItem[];
  /** Menu content, after the items. */
  children?: ReactNode;
  className?: string;
};
export function AppSuite({
  label = "Apps",
  items,
  className,
  children,
  ...props
}: AppSuiteProps) {
  return (
    <RACDialogTrigger {...props}>
      <IconButton
        aria-label={label}
        className={clsx(className, "app-suite-button")}
        variant="subtle"
      >
        <IconLayers />
      </IconButton>
      <RACPopover placement="bottom end" className="app-suite-popover">
        <RACDialog aria-label={label} className="app-suite-menu">
          <nav aria-label={label} className="app-suite-apps">
            {items?.map((item) => (
              <NavItemButton key={navItemKey(item)} item={item} />
            ))}
            {children}
          </nav>
        </RACDialog>
      </RACPopover>
    </RACDialogTrigger>
  );
}
