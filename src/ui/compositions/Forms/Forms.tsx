import clsx from "clsx";
import {
  Button,
  ButtonGroup,
  CheckboxField,
  Form,
  InputField,
  SelectField,
  SelectItem,
  TextareaField,
  TextHeading,
  type FormProps,
} from "primitives";
import { ReactNode } from "react";
import "./forms.css";

export type FormBoxProps = FormProps;
export function FormBox({ className, ...props }: FormBoxProps) {
  const classNames = clsx(className, "form-box");
  return <Form className={classNames} {...props} />;
}

/**
 * Figma: "Form Address" (5010:10782). A postal address in a FormBox: street,
 * unit, city, state, ZIP Code, a delivery note and a choice to save it.
 */
export type FormAddressProps = FormBoxProps & {
  /** Heading of the form. */
  legend?: ReactNode;
  /** Options of the State field. */
  states?: { id: string; name: string }[];
  /** Label of the submit button. */
  submitLabel?: string;
};
export function FormAddress({
  legend = "Address",
  states = [],
  submitLabel = "Save address",
  ...props
}: FormAddressProps) {
  return (
    <FormBox {...props}>
      <TextHeading elementType="h2">{legend}</TextHeading>
      <InputField
        name="street"
        label="Street address"
        placeholder="Street address or P.O. Box"
        autoComplete="address-line1"
      />
      <InputField
        name="unit"
        label="Unit or suite number"
        placeholder="Apt, suite, unit, building, floor, etc."
        autoComplete="address-line2"
      />
      <InputField name="city" label="City" autoComplete="address-level2" />
      <SelectField
        name="state"
        label="State"
        placeholder="Select"
        items={states}
        autoComplete="address-level1"
      >
        {(state) => <SelectItem>{state.name}</SelectItem>}
      </SelectField>
      <InputField name="zip" label="ZIP Code" autoComplete="postal-code" />
      <TextareaField name="note" label="Delivery note" />
      <CheckboxField
        name="save"
        label="Save this address"
        description="Read our T&Cs"
        defaultSelected
      />
      <ButtonGroup align="justify">
        <Button type="submit" variant="primary">
          {submitLabel}
        </Button>
      </ButtonGroup>
    </FormBox>
  );
}
