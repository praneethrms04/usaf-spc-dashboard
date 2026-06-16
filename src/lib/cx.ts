/**
 * Join truthy class names into a single space-separated string. Falsy values
 * (false, null, undefined, "") are dropped, so conditional classes read cleanly:
 *   cx("btn", `btn-${variant}`, isActive && "is-active")
 */
export const cx = (
  ...classes: Array<string | false | null | undefined>
): string => classes.filter(Boolean).join(" ");
