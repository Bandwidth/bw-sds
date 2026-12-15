// url=<FIGMA_TEMPLATES_TASK_FLOW>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Templates.tsx
// component=TemplateTaskFlow

import figma from "figma";

const instance = figma.selectedInstance;
const current = instance.getEnum("Step", {
  Select: "1",
  Form: "2",
  Review: "3",
  Result: "4",
});

export default {
  id: "TemplateTaskFlow-5039-6364",
  imports: [
    'import { ActionBar, PageHeader, SectionCard, Stepper, SuiteNav, TemplateTaskFlow } from "compositions";',
  ],
  example: figma.code`<TemplateTaskFlow
      suiteNav={<SuiteNav />}
      header={<PageHeader title="Task title" subtitle="Where this task started" />}
      stepper={<Stepper steps={["Select", "Form", "Review", "Result"]} current={${current}} />}
      summary={<SectionCard title="Summary" />}
      actions={<ActionBar />}
    >
      {/* Step content */}
    </TemplateTaskFlow>`,
};
