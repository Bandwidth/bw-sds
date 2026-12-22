// Tabs. bw-sds: <Tabs selectedKey> holding a <TabList> of <Tab>s and the
// <TabPanel>s. Alloy: a provider holds the selected tab, the tab row and the
// panes sit inside it, and the panes are wrapped once more.
//
//   <Tabs selectedKey="a">                 <TabsProvider selectedTab="a">
//     <TabList><Tab id="a">A</Tab></TabList>   <Tabs><TabsItem tabId="a" label="A" /></Tabs>
//     <TabPanel id="a">…</TabPanel>            <TabsContent><TabsPane tabId="a">…</TabsPane></TabsContent>
//   </Tabs>                                </TabsProvider>
//
// The map marks all four rows by hand, each with its `structure`: the group
// needs three parts, the row and the panes hold only inside the group, and a
// tab's label is text only. So the whole group is rewritten here in one go,
// and a TabList, Tab or TabPanel met on its own is left for a person.
//
// The provider's name and its prop come from the map's line for `selectedKey`
// (`Tabs` itself is a name trap in the map: Alloy's `Tabs` is the tab row).
// The props of each part follow the lines of its own row. The wrapper around
// the panes is named only in the map's `structure` sentences, so its name is
// written here.
import {
  Bail,
  meaningfulChildren,
  plainText,
  stringAttribute,
} from "../engine.mjs";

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
    const isPane = (child) => ctx.exportOf(child) === "TabPanel";
    const isList = (child) => ctx.exportOf(child) === "TabList";
    if (
      !children.length ||
      !children.every((child) => isList(child) || isPane(child))
    ) {
      throw new Bail(
        `only a TabList followed by TabPanels is converted. ${row.structure}`,
      );
    }
    const lists = children.filter(isList);
    const panes = children.filter(isPane);
    const firstPane = children.findIndex(isPane);
    if (
      panes.length &&
      children.slice(firstPane).some((child) => !isPane(child))
    ) {
      throw new Bail(
        `the TabPanels are not together; wrap them in one \`${WRAPPER}\` by hand`,
      );
    }
    for (const part of [...lists, ...panes]) {
      if (!ctx.bindingOf(part).row.alloy?.public) {
        throw new Bail(
          `the map has no public Alloy counterpart for ${ctx.exportOf(part)}`,
        );
      }
    }
    // A tab's label is its children in bw-sds and a text prop in Alloy.
    const labelled = lists.flatMap((list) =>
      meaningfulChildren(list).map((tab) => {
        const tabRow = ctx.bindingOf(tab)?.row;
        const label =
          ctx.exportOf(tab) === "Tab"
            ? ctx.line(tabRow, "children")?.alloy_parts?.[0]?.prop
            : null;
        const text = label ? plainText(tab) : null;
        if (text === null) {
          throw new Bail(
            `only Tabs with plain text in a TabList are converted. ${tabRow?.structure ?? row.structure}`,
          );
        }
        return { tab, written: stringAttribute(label, text) };
      }),
    );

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
      tag: ctx.tagFor(binding.imported, row, selected.component),
      skip: new Set(["selectedKey"]),
      keepChildren: true,
      required: [],
    });
    for (const list of lists) ctx.part(list, { keepChildren: true });
    for (const { tab, written } of labelled) {
      ctx.part(tab, { extra: [written], dropChildren: true });
      ctx.stats.childrenToProp += 1;
    }
    for (const pane of panes) ctx.part(pane);
    if (panes.length) {
      const wrapper = ctx.alloyName(row.alloy.import, WRAPPER);
      ctx.insert(panes[0].getStart(ctx.sourceFile), `<${wrapper}>`);
      ctx.insert(panes[panes.length - 1].end, `</${wrapper}>`);
    }
  },
};
