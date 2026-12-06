import { type ButtonStyleProps, buttonStyles } from "./button.styles";
import { cn } from "../../utils/classNameMerge";

export interface ButtonProps extends ButtonStyleProps {
  label: string;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}

export const Button = ({
  variant = "primary",
  size = "medium",
  label,
  className,
  disabled = false,
  onClick,
}: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(buttonStyles({ variant, size }), className)}
    >
      {label}
    </button>
  );
};
