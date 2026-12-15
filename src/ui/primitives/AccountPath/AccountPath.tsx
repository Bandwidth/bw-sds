/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * This component did not exist in code. It was built from the Figma component
 * "Account path" (node 5025:4937) so that Code Connect has something to map to.
 * Check it against the orange "Built by Claude: check these" section on the
 * Atomic page of the SDS Figma file, then remove this notice.
 */
import clsx from "clsx";
import { IconChevronRight } from "icons";
import { ComponentPropsWithoutRef, Fragment } from "react";
import { Link as RACLink } from "react-aria-components";
import "./accountPath.css";

export type AccountPathLevel = { label: string; href?: string };
export type AccountPathProps = Omit<
  ComponentPropsWithoutRef<"nav">,
  "children"
> & {
  /** Levels from the global account down. Earlier levels are links, the last is the current one. */
  levels: AccountPathLevel[];
};
/** Breadcrumb for where an item lives: GAN / SAN, plus sub-account or location. */
export function AccountPath({ levels, className, ...props }: AccountPathProps) {
  return (
    <nav
      aria-label="Account path"
      {...props}
      className={clsx(className, "account-path")}
    >
      {levels.map((level, i) => {
        const isLast = i === levels.length - 1;
        return (
          <Fragment key={`${level.label}-${i}`}>
            {isLast ? (
              <span className="account-path-current" aria-current="page">
                {level.label}
              </span>
            ) : (
              <>
                <RACLink className="account-path-link" href={level.href}>
                  {level.label}
                </RACLink>
                <IconChevronRight size="16" />
              </>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
