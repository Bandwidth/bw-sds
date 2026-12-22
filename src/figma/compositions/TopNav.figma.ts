// url=<FIGMA_ORGANISMS_TOP_NAV>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Shell.tsx
// component=TopNav

import figma from "figma";

const instance = figma.selectedInstance;

// "Top nav/Default" has no component properties. Its parts are nested
// instances: the account Select Field and the Search, and, in the slot of the
// Navigation Pill List at the end, the Avatar and the App suite.
// Not mapped: the "Circle" logo frame is the default logo mark of TopNav.
const select = instance.findInstance("Select Field");
let account;
if (select.type === "INSTANCE") {
  account = select.executeTemplate().example;
}
const searchLayer = instance.findInstance("Search");
let search;
if (searchLayer.type === "INSTANCE") {
  search = searchLayer.executeTemplate().example;
}
const avatarLayer = instance.findInstance("Avatar", {
  traverseInstances: true,
});
let avatar;
if (avatarLayer.type === "INSTANCE") {
  avatar = avatarLayer.executeTemplate().example;
}
const appSuiteLayer = instance.findInstance("App suite", {
  traverseInstances: true,
});
let appSuite;
if (appSuiteLayer.type === "INSTANCE") {
  appSuite = appSuiteLayer.executeTemplate().example;
}

export default {
  id: "TopNav",
  imports: ['import { TopNav } from "compositions";'],
  example: figma.code`<TopNav
      ${account ? figma.code`account={${account}}` : ""}
      ${search ? figma.code`search={${search}}` : ""}
    >
      ${avatar}
      ${appSuite}
    </TopNav>`,
  metadata: { nestable: true },
};
