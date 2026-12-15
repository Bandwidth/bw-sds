// url=<FIGMA_TEMPLATES_DASHBOARD>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Templates.tsx
// component=TemplateDashboard

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const customizePanel = instance.getEnum("State", {
  Customize: figma.helpers.react.jsxElement("<>{/* Widget library */}</>"),
});

export default {
  id: "TemplateDashboard-5036-5906",
  imports: [
    'import { AppNav, DashboardGridItem, DashboardWidget, PageHeader, SuiteNav, TemplateDashboard } from "compositions";',
  ],
  example: figma.code`<TemplateDashboard
      suiteNav={<SuiteNav />}
      appNav={<AppNav />}
      header={<PageHeader title="Dashboard title" subtitle="Dashboard description" />}${rp("customizePanel", customizePanel)}
    >
      <DashboardGridItem span={4}>
        <DashboardWidget type="metric" title="Widget title" />
      </DashboardGridItem>
    </TemplateDashboard>`,
};
