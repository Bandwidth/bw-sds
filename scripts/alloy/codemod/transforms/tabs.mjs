// Tabs. bw-sds: <Tabs selectedKey> holding a <TabList> of <Tab>s and the
// <TabPanel>s. Alloy: a provider holds the selected tab, the tab row and the
// panes sit inside it, and the panes are wrapped once more.
//
//   <Tabs selectedKey="a">                 <TabsProvider selectedTab="a">
//     <TabList><Tab id="a">A</Tab></TabList>   <Tabs><TabsItem tabId="a" label="A" /></Tabs>
//     <TabPanel id="a">…</TabPanel>            <TabsContent><TabsPane tabId="a">…</TabsPane></TabsContent>
//   </Tabs>                                </TabsProvider>
//
// The tab row, the tabs and the panes are plain renames the map already gives;
// this transform does the provider and the wrapper. The provider's name and
// its prop come from the map's line for `selectedKey`; the wrapper is named
// only in the map's notes, so its name is written here.
import { Bail, meaningfulChildren } from "../engine.mjs";

const WRAPPER = "TabsContent";

export const tabs = {
  name: "tabs",
  // Left as they are when the Tabs around them is not converted.
  parts: ["TabList", "Tab", "TabPanel"],
  element(ctx, element, binding) {
    const { row } = binding;
    const selected = ctx.line(row, "selectedKey")?.alloy_parts?.[0];
    if (!selected)
      throw new Bail("the map no longer says where `selectedKey` goes");

    const children = meaningfulChildren(element);
    const rowOfChild = (child) => ctx.bindingOf(child)?.row;
    const isPane = (child) => ctx.exportOf(child) === "TabPanel";
    const isList = (child) => ctx.exportOf(child) === "TabList";
    if (
      !children.length ||
      !children.every((child) => isList(child) || isPane(child))
    ) {
      throw new Bail(
        "only a TabList followed by TabPanels is converted; build the rest by hand: `TabsProvider` around `Tabs` (the row) and `TabsContent` (the panes)",
      );
    }
    const panes = children.filter(isPane);
    const firstPane = children.findIndex(isPane);
    if (
      panes.length &&
      children.slice(firstPane).some((child) => !isPane(child))
    ) {
      throw new Bail(
        "the TabPanels are not together; wrap them in one `TabsContent` by hand",
      );
    }
    if (panes.some((pane) => !rowOfChild(pane)?.alloy?.public)) {
      throw new Bail("the map has no public Alloy counterpart for TabPanel");
    }

    const key = ctx.attribute(element, "selectedKey");
    if (key) {
      ctx.edit(key.name.getStart(ctx.sourceFile), key.name.end, selected.prop);
      ctx.stats.propsRenamed += 1;
    } else {
      ctx.hand(
        element,
        binding.imported,
        selected.prop,
        "required in Alloy",
        `\`${selected.component}\` needs \`${selected.prop}\`: the id of the tab shown first`,
      );
    }
    ctx.convertElement(element, binding, {
      tag: ctx.alloyName(row.alloy.import, selected.component),
      skip: new Set(["selectedKey"]),
      required: [],
    });
    if (panes.length) {
      const wrapper = ctx.alloyName(row.alloy.import, WRAPPER);
      ctx.insert(panes[0].getStart(ctx.sourceFile), `<${wrapper}>`);
      ctx.insert(panes[panes.length - 1].end, `</${wrapper}>`);
    }
  },
};

// A tab's label is its children in bw-sds and the `label` prop in Alloy, which
// takes text only. The engine moves plain text children on this flag.
export const tab = { name: "tabs", childrenAsText: true };
