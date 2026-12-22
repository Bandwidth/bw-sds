// url=<FIGMA_TABS_TAB>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Tab/Tab.tsx
// component=Tab
// Not mapped: "State": hover look, no prop in code
// Not mapped: "Active": selected tab; in code the Tabs selectedKey decides which tab is active

import figma from "figma"

const label = figma.selectedInstance.getString("Label")

export default {
  id: "Tab",
  imports: ['import { Tab } from "primitives";'],
  example: figma.code`<Tab${figma.helpers.react.renderProp("id", label)}>${label}</Tab>`,
  metadata: { nestable: true },
}
