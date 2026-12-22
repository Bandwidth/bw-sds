// The hand-written transforms, by bw-sds export name. Each lives in its own
// file with a before and after at the top.
//
//   element(ctx, element, binding)   rewrites one element, or throws Bail with
//                                    a how-to when the code is written in a way
//                                    it does not cover (nothing is changed then)
//   parts                            exports that belong inside that element;
//                                    they are left alone with it when it bails
//
// A transform is how a row the map marks `codemod: "by hand"` is switched
// after all: the map says its lines may not be applied one by one, and its
// `switch` says "hand-written transform". The transform answers for the
// structure; the props it does not move itself still follow their lines.
//
// The map has 33 such rows. Those without an entry here go on the by-hand
// list with the map's `structure` sentence or its note: IconButton and
// DestructiveIconButton (the icon child becomes an icon name), Tooltip,
// Navigation, NavigationButton, NavigationPill and LeftNav (entries of
// `items`; the map's `navigation` block now gives the keys), MenuItem,
// MenuTrigger, MenuButton, MenuPopover, AccordionItem, DialogButton,
// DialogClose, Description, FieldError. TabList, Tab, TabPanel and the parts
// of a Pagination are rewritten by the transform of the element around them.
import { card } from "./card.mjs";
import { dialog, dialogModal, dialogTitle } from "./dialog.mjs";
import { pagination, tableFooter } from "./pagination.mjs";
import { selectField, selectItem } from "./select-options.mjs";
import { tabs } from "./tabs.mjs";

export const transforms = {
  Tabs: tabs,
  DialogModal: dialogModal,
  Dialog: dialog,
  DialogTitle: dialogTitle,
  SelectField: selectField,
  SelectItem: selectItem,
  Pagination: pagination,
  TableFooter: tableFooter,
  Card: card,
};
