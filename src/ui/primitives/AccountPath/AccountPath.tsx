import clsx from "clsx";
import { IconChevronRight } from "icons";
import { ComponentPropsWithoutRef } from "react";
import "./accountPath.css";

export type AccountPathProps = Omit<
  ComponentPropsWithoutRef<"nav">,
  "children"
> & {
  /**
   * Ordered from the top-level account (GAN) down to the account (SAN) and, if
   * it applies, a sub-account or location. The last item is emphasized.
   */
  levels: [string, string] | [string, string, string];
};
/**
 * Breadcrumb that shows the owning account on headers and list rows.
 */
export function AccountPath({
  levels,
  className,
  "aria-label": ariaLabel = "Account path",
  ...props
}: AccountPathProps) {
  return (
    <nav
      {...props}
      aria-label={ariaLabel}
      className={clsx(className, "account-path")}
    >
      <ol className="account-path-list">
        {levels.map((level, i) => (
          <li
            key={`${level}-${i}`}
            className="account-path-level"
            aria-current={i === levels.length - 1 ? "location" : undefined}
          >
            {i > 0 && <IconChevronRight />}
            {level}
          </li>
        ))}
      </ol>
    </nav>
  );
}
