/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * Figma: "Task action bar" (5595:19754), Organisms section of the Atomic
 * page. The bar of a task flow: it floats near the bottom of the page, with
 * the compact Stepper on the left and the step's buttons on the right.
 *
 * The props follow the TaskActionBar of Alloy's Task flow template: the
 * steps as data and one object per button, not slots. A button shows when
 * its action is passed. Figma's "Has stepper" is `steps` with two or more
 * names; "Has cancel", "Has back", "Has save draft" and "Has secondary
 * action" are `cancelAction`, `backAction`, `saveDraftAction` and
 * `secondaryAction`.
 *
 * There is no Exit button. On the result step pass `allStepsDone` and leave
 * out `cancelAction` and `backAction`.
 */
import clsx from "clsx";
import { IconChevronLeft, IconX } from "icons";
import { Button } from "primitives";
import { ReactNode } from "react";
import {
  Toolbar as RACToolbar,
  type ToolbarProps as RACToolbarProps,
} from "react-aria-components";
import { Stepper, type StepperStepState } from "./Molecules";
import "./taskActionBar.css";

/** One button of the bar. Alloy: TemplateTaskFlowAction. */
export type TaskAction = {
  /** Button label. Cancel, Back and Save draft have a default. */
  label?: string;
  isDisabled?: boolean;
  /** Called when the button is pressed. */
  onPress?: () => void;
};

/**
 * An action whose label the page must supply: the primary and the secondary
 * action. Alloy: TemplateTaskFlowNamedAction.
 */
export type TaskNamedAction = TaskAction & { label: string };

/** A task with one step has nothing to show progress on. */
const MIN_STEPS_FOR_STEPPER = 2;

const NO_ACTIVE_STEP = -1;

/**
 * The state the Stepper takes for one step, as Alloy's task flow works it
 * out: done steps are completed, the current step is unlocked, the ones
 * after it are locked.
 */
function stepState(
  index: number,
  currentIndex: number,
  allStepsDone: boolean,
): StepperStepState {
  if (allStepsDone || index < currentIndex) return "completed";
  return index === currentIndex ? "unlocked" : "locked";
}

export type TaskActionBarProps = Omit<
  RACToolbarProps,
  "children" | "className" | "style"
> & {
  className?: string;
  /** Names of the steps, in order, up to six. The stepper shows from two up. */
  steps?: string[];
  /** Position of the current step, counted from 1. */
  currentStep?: number;
  /** True on the result step: every step is marked as done. */
  allStepsDone?: boolean;
  /** Cancel button. Leave it out on the result step. */
  cancelAction?: TaskAction;
  /** Back button. Leave it out on the first step and on the result step. */
  backAction?: TaskAction;
  /** Save draft button. */
  saveDraftAction?: TaskAction;
  /** One more button beside the primary one, such as "Download results". */
  secondaryAction?: TaskNamedAction;
  /** The step's main button: Next, Submit, or the way out on the result step. */
  primaryAction?: TaskNamedAction;
};
export function TaskActionBar({
  steps = [],
  currentStep = 1,
  allStepsDone = false,
  cancelAction,
  backAction,
  saveDraftAction,
  secondaryAction,
  primaryAction,
  className,
  ...props
}: TaskActionBarProps) {
  const hasStepper = steps.length >= MIN_STEPS_FOR_STEPPER;
  const hasActions = Boolean(
    cancelAction ||
      backAction ||
      saveDraftAction ||
      secondaryAction ||
      primaryAction,
  );
  if (!hasStepper && !hasActions) return null;

  return (
    <RACToolbar
      aria-label="Task actions"
      {...props}
      className={clsx(className, "task-action-bar")}
    >
      {hasStepper && (
        <Stepper
          compact
          steps={steps.map((label, index) => ({
            label,
            state: stepState(index, currentStep - 1, allStepsDone),
          }))}
          activeIndex={allStepsDone ? NO_ACTIVE_STEP : currentStep - 1}
        />
      )}
      {hasActions && (
        <div className="task-action-bar-actions">
          <TaskActionButton
            action={cancelAction}
            defaultLabel="Cancel"
            icon={<IconX />}
            variant="subtle"
          />
          <TaskActionButton
            action={backAction}
            defaultLabel="Back"
            icon={<IconChevronLeft />}
            variant="subtle"
          />
          <TaskActionButton
            action={saveDraftAction}
            defaultLabel="Save draft"
            variant="subtle"
          />
          <TaskActionButton action={secondaryAction} variant="neutral" />
          <TaskActionButton action={primaryAction} variant="primary" />
        </div>
      )}
    </RACToolbar>
  );
}

function TaskActionButton({
  action,
  defaultLabel,
  icon,
  variant,
}: {
  action?: TaskAction;
  defaultLabel?: string;
  icon?: ReactNode;
  variant: "primary" | "neutral" | "subtle";
}) {
  if (!action) return null;
  return (
    <Button
      size="small"
      variant={variant}
      isDisabled={action.isDisabled}
      onPress={action.onPress}
    >
      {icon}
      {action.label ?? defaultLabel}
    </Button>
  );
}
