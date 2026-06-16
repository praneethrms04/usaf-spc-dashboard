import type { ButtonHTMLAttributes } from "react";
import { cx } from "@/lib";
import "./Button.css";

type ButtonVariant = "primary" | "teal" | "green";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

// Labeled, pill-shaped action button. Compose an icon + text as children:
//   <Button variant="green"><ExportIcon size={16} /> Export to CSV</Button>
const Button = ({
  variant = "primary",
  className,
  type = "button",
  ...rest
}: ButtonProps) => {
  const classes = cx("btn", `btn-${variant}`, className);
  return <button type={type} className={classes} {...rest} />;
};

export default Button;
