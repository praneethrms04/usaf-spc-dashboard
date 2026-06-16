import type { ButtonHTMLAttributes } from "react";
import { cx } from "@/lib";
import "./IconButton.css";

type IconButtonVariant = "solid" | "ghost";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** `solid` is the filled blue square; `ghost` is a borderless icon. */
  variant?: IconButtonVariant;
  /** Adds the active focus ring (e.g. while a drawer it opens is open). */
  active?: boolean;
}

// Square, icon-only button. Pass a single icon as children:
//   <IconButton aria-label="Open filters"><SlidersIcon size={18} /></IconButton>
const IconButton = ({
  variant = "solid",
  active = false,
  className,
  type = "button",
  ...rest
}: IconButtonProps) => {
  const classes = cx(
    "square-btn",
    variant === "ghost" && "ghost",
    active && "is-active",
    className,
  );
  return <button type={type} className={classes} {...rest} />;
};

export default IconButton;
