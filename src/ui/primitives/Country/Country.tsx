import clsx from "clsx";
import { ComponentPropsWithoutRef } from "react";
import "./country.css";

export type CountryProps = ComponentPropsWithoutRef<"span"> & {
  /**
   * ISO 3166-1 alpha-2 code, such as `US`. Shown in the flag box until flag
   * images are available.
   */
  code: string;
  /**
   * Country name. Omit to show only the code.
   */
  name?: string;
};
export function Country({ code, name, className, ...props }: CountryProps) {
  return (
    <span {...props} className={clsx(className, "country")}>
      <abbr className="country-code" title={name}>
        {code}
      </abbr>
      {name && <span className="country-name">{name}</span>}
    </span>
  );
}
