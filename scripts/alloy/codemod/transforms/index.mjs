// The hand-written transforms, by bw-sds export name. Each lives in its own
// file with a before and after at the top.
//
//   element(ctx, element, binding)   rewrites one element, or throws Bail with
//                                    a how-to when the code is written in a way
//                                    it does not cover (nothing is changed then)
//   parts                            exports that belong inside that element;
//                                    they are left alone with it when it bails
//   asChildren(ctx, parent, children, prop)
//                                    turns the children of a switched element
//                                    into the text of one attribute
//   childrenAsText                   plain text children may move to the prop
//                                    the map names, although the line has a note
//
// The map marks 20 exports "hand-written transform". Those without an entry
// here are not mechanical and go on the by-hand list with the map's note:
// Navigation, NavigationButton, NavigationPill (the map gives no keys for the
// entries of `items`), MenuTrigger, MenuButton, MenuPopover (Alloy's menu draws
// its own trigger), DialogButton, DialogClose, Description, FieldError.
// Card, DialogModal, Tab and TableFooter are here although the map says
// "codemod from this map": a rename does not cover their structure.
import { card } from "./card.mjs";
import { dialog, dialogModal, dialogTitle } from "./dialog.mjs";
import { pagination, paginationPart, tableFooter } from "./pagination.mjs";
import { selectOptions } from "./select-options.mjs";
import { tab, tabs } from "./tabs.mjs";

export const transforms = {
  Tabs: tabs,
  Tab: tab,
  DialogModal: dialogModal,
  Dialog: dialog,
  DialogTitle: dialogTitle,
  SelectItem: selectOptions,
  Pagination: pagination,
  PaginationList: paginationPart,
  PaginationPage: paginationPart,
  PaginationNext: paginationPart,
  PaginationPrevious: paginationPart,
  PaginationGap: paginationPart,
  TableFooter: tableFooter,
  Card: card,
};
