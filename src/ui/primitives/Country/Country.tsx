/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * This component did not exist in code. It was built from the Figma component
 * "Country" (node 5024:4923) so that Code Connect has something to map to.
 * Check it against the orange "Built by Claude: check these" section on the
 * Atomic page of the SDS Figma file, then remove this notice.
 */
import clsx from "clsx";
import { ComponentPropsWithoutRef } from "react";
import "./country.css";

export type CountryProps = ComponentPropsWithoutRef<"span"> & {
  /** ISO country code shown in the flag box, e.g. "US". */
  code: string;
  /** Country name, e.g. "United States". */
  name: string;
  /** Hide the name to show the flag box only. */
  showName?: boolean;
};
/** Country for numbers, requirements packages, customer profiles and senders. */
export function Country({
  code,
  name,
  showName = true,
  className,
  ...props
}: CountryProps) {
  return (
    <span {...props} className={clsx(className, "country")}>
      <span className="country-flag" title={showName ? undefined : name}>
        {code}
      </span>
      {showName && <span className="country-name">{name}</span>}
    </span>
  );
}
