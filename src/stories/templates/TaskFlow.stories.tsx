import type { Meta, StoryObj } from "@storybook/react";
import {
  DropZone,
  ListRow,
  PageHeader,
  SectionCard,
  TemplateTaskFlow,
  type TemplateTaskFlowProps,
} from "compositions";
import { IconAlertTriangle } from "icons";
import { Flex } from "layout";
import {
  Button,
  CheckboxField,
  InputField,
  Notification,
  ProgressBar,
  PropertyField,
  RadioField,
  RadioGroup,
  Search,
  SelectField,
  SelectItem,
  StatusBadge,
  Text,
  TextLink,
  TextSmall,
  TextStrong,
} from "primitives";
import { useState } from "react";
import { FileTrigger } from "react-aria-components";
import { ShellLeftNav, ShellTopNav } from "./templateShell";

/**
 * Template. A task done in steps: select, fill in, review, then the result.
 * Built from `PageHeader`, `SectionCard` and the `TaskActionBar`, which holds
 * the stepper and the step's buttons and floats near the bottom of the page.
 * Placeholder content only; real content belongs on a page.
 *
 * **Step** is the kind of step showing. On the result step every step is
 * marked as done and there is no Cancel or Back: the primary action leaves the
 * task. "Through a task" walks the four steps with the buttons.
 */
const meta: Meta<typeof TemplateTaskFlow> = {
  component: TemplateTaskFlow,
  title: "Templates/Task Flow",
  parameters: { layout: "fullscreen" },
};
export default meta;

type Step = NonNullable<TemplateTaskFlowProps["step"]>;
type StoryArgs = {
  step: Step;
  hasSummary: boolean;
  hasStepHeading: boolean;
  hasLeftNav: boolean;
  hasSaveDraft: boolean;
};
type Story = StoryObj<StoryArgs>;

const order: Step[] = ["select", "form", "review", "result"];
const stepNames = ["Select", "Details", "Review", "Result"];
const defaults: StoryArgs = {
  step: "select",
  hasSummary: false,
  hasStepHeading: false,
  hasLeftNav: true,
  hasSaveDraft: false,
};

export const TaskFlow: Story = {
  argTypes: { step: { control: "select", options: order } },
  args: defaults,
  render: (args) => <TaskFlowExample {...args} />,
};
export const TaskFlowForm: Story = {
  name: "Task Flow (form)",
  args: { ...defaults, step: "form" },
  render: (args) => <TaskFlowExample {...args} />,
};
export const TaskFlowReview: Story = {
  name: "Task Flow (review)",
  args: { ...defaults, step: "review" },
  render: (args) => <TaskFlowExample {...args} />,
};
export const TaskFlowResult: Story = {
  name: "Task Flow (result)",
  args: { ...defaults, step: "result" },
  render: (args) => <TaskFlowExample {...args} />,
};
export const TaskFlowSummary: Story = {
  name: "Task Flow (summary, step heading, save draft)",
  args: {
    ...defaults,
    step: "form",
    hasSummary: true,
    hasStepHeading: true,
    hasSaveDraft: true,
  },
  render: (args) => <TaskFlowExample {...args} />,
};

function ThroughATask() {
  const [index, setIndex] = useState(0);
  return (
    <TaskFlowExample
      {...defaults}
      hasStepHeading
      step={order[index]}
      onBack={() => setIndex(Math.max(0, index - 1))}
      onNext={() => setIndex(index === 3 ? 0 : index + 1)}
    />
  );
}
export const TaskFlowThrough: StoryObj<typeof TemplateTaskFlow> = {
  name: "Task Flow (through a task)",
  render: () => <ThroughATask />,
};

const selectStep = (
  <SectionCard
    title="Step title"
    subHeading="What the person is choosing and why"
  >
    <Flex gap="300">
      <div style={{ flex: 1 }}>
        <Search aria-label="Search" placeholder="Search" />
      </div>
      {["first", "second"].map((key) => (
        <div key={key} style={{ flex: "none", width: "9rem" }}>
          <SelectField aria-label={`Filter, ${key}`} placeholder="Filter">
            <SelectItem id="a">Option A</SelectItem>
            <SelectItem id="b">Option B</SelectItem>
          </SelectField>
        </div>
      ))}
    </Flex>
    <SectionCard variant="list" aria-label="Results">
      {[true, true, false, false, false].map((isSelected, index) => (
        <ListRow
          key={index}
          leading={
            <CheckboxField
              aria-label={`Select result item ${index + 1}`}
              defaultSelected={isSelected}
            />
          }
          label="Result item"
        >
          <TextSmall>Attribute</TextSmall>
          <TextSmall>Attribute</TextSmall>
        </ListRow>
      ))}
    </SectionCard>
    <TextSmall>
      Selected count · <TextLink href="#">Load more results</TextLink>
    </TextSmall>
  </SectionCard>
);

const formStep = (
  <>
    <SectionCard title="Section title" subHeading="What this section collects">
      <Flex gap="400">
        <div style={{ flex: 1 }}>
          <InputField label="Label" placeholder="Placeholder" />
        </div>
        <div style={{ flex: 1 }}>
          <InputField label="Label" placeholder="Placeholder" />
        </div>
      </Flex>
      <SelectField label="Label" placeholder="Choose one">
        <SelectItem id="a">Option A</SelectItem>
        <SelectItem id="b">Option B</SelectItem>
      </SelectField>
      <RadioGroup label="Label" defaultValue="one">
        <RadioField
          value="one"
          label="Option"
          description="What this option means"
        />
        <RadioField
          value="two"
          label="Option"
          description="What this option means"
        />
      </RadioGroup>
      <InputField
        label="Label"
        defaultValue="Value"
        isInvalid
        errorMessage="Inline error: what to fix"
      />
    </SectionCard>
    <SectionCard
      title="Section title"
      subHeading="Supporting documents, e.g. LOA or requirements"
    >
      <DropZone>
        Drop files here, or
        <FileTrigger>
          <Button variant="neutral" size="small">
            Choose files
          </Button>
        </FileTrigger>
      </DropZone>
      <Flex alignPrimary="center">
        <TextLink href="#">Prefill from a customer profile</TextLink>
      </Flex>
    </SectionCard>
  </>
);

const reviewStep = (
  <>
    <Notification variant="alert" icon={<IconAlertTriangle size="20" />}>
      <TextStrong>Before you submit</TextStrong>
      <Text>
        Impact and anything that cannot be undone, e.g. cost, or numbers that
        stop working.
      </Text>
    </Notification>
    {["one", "two"].map((key) => (
      <SectionCard
        key={key}
        title="Section title"
        headerActions={<TextLink href="#">Edit</TextLink>}
      >
        <dl style={{ margin: 0 }}>
          <Flex wrap gap="600">
            <PropertyField label="Label" value="Value" />
            <PropertyField label="Label" value="Value" />
            <PropertyField label="Label" value="Value" />
            <PropertyField label="Label" value="Value" />
          </Flex>
        </dl>
      </SectionCard>
    ))}
    <CheckboxField label="Acknowledgement, if the task needs one" />
  </>
);

const resultStep = (
  <SectionCard title="Result title" subHeading="What happened, in one sentence">
    <Flex alignSecondary="center" gap="300" wrap>
      <StatusBadge status="active" />
      <StatusBadge status="pending" />
      <StatusBadge status="failed" />
      <TextSmall>Counts per outcome</TextSmall>
    </Flex>
    <ProgressBar
      aria-label="Progress"
      value={25}
      status="Status message while the rest finishes"
    />
    <SectionCard variant="list" aria-label="Failed items">
      {["one", "two", "three"].map((key) => (
        <ListRow
          key={key}
          fill="content"
          label="Item"
          action={
            <Button variant="subtle" size="small">
              Retry
            </Button>
          }
        >
          <StatusBadge status="failed" />
          <TextSmall>Reason it failed and how to fix it</TextSmall>
        </ListRow>
      ))}
    </SectionCard>
  </SectionCard>
);

const content: Record<Step, React.ReactNode> = {
  select: selectStep,
  form: formStep,
  review: reviewStep,
  result: resultStep,
};

function TaskFlowExample({
  step,
  hasSummary,
  hasStepHeading,
  hasLeftNav,
  hasSaveDraft,
  onBack = () => {},
  onNext = () => {},
}: StoryArgs & { onBack?: () => void; onNext?: () => void }) {
  const currentStep = order.indexOf(step) + 1;
  const primaryLabel = { select: "Next", form: "Next", review: "Submit" };
  return (
    <TemplateTaskFlow
      topNav={<ShellTopNav />}
      leftNav={hasLeftNav && <ShellLeftNav />}
      step={step}
      steps={stepNames}
      currentStep={currentStep}
      hasStepHeading={hasStepHeading}
      header={
        <PageHeader
          title="Task title"
          subtitle="Where this task started, e.g. My Numbers"
        />
      }
      summary={
        hasSummary && (
          <SectionCard title="Summary">
            <dl style={{ margin: 0 }}>
              <Flex direction="column" gap="300">
                <PropertyField
                  direction="horizontal"
                  label="Label"
                  value="Value"
                />
                <PropertyField
                  direction="horizontal"
                  label="Label"
                  value="Value"
                />
                <PropertyField
                  direction="horizontal"
                  label="Total"
                  value="Value"
                />
              </Flex>
            </dl>
          </SectionCard>
        )
      }
      cancelAction={{ onPress: () => {} }}
      backAction={currentStep > 1 ? { onPress: onBack } : undefined}
      saveDraftAction={hasSaveDraft ? { onPress: () => {} } : undefined}
      secondaryAction={
        step === "result"
          ? { label: "Download results", onPress: () => {} }
          : undefined
      }
      primaryAction={
        step === "result"
          ? { label: "Go to the result", onPress: onNext }
          : { label: primaryLabel[step], onPress: onNext }
      }
    >
      {content[step]}
    </TemplateTaskFlow>
  );
}
