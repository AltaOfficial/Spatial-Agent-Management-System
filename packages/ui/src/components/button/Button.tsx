import type { ComponentProps } from "react";
import { type ButtonStyleProps, buttonStyles } from "./button.styles";
import { cn } from "../../utils/classNameMerge";

// Accepts every native <button> prop (onClick, disabled, type, aria-*, ...)
// plus the style variants. Defaults live in buttonStyles' defaultVariants.
export interface ButtonProps extends ComponentProps<"button">, ButtonStyleProps {
  label: string;
}

export const Button = ({ variant, size, label, className, ...props }: ButtonProps) => {
  return (
    <button className={cn(buttonStyles({ variant, size }), className)} {...props}>
      {label}
    </button>
  );
};
