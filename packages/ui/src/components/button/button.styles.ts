import { cva, type VariantProps } from "class-variance-authority";

export const buttonStyles = cva(
  "rounded border font-medium hover:cursor-pointer hover:opacity-70 disabled:opacity-50 disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        primary: "bg-blue-600 text-white",
        secondary: "bg-transparent text-gray-800",
      },
      size: {
        small: "px-2 py-1 text-sm",
        medium: "px-2 py-2",
        large: "px-6 py-3 text-lg",
      },
    },
    defaultVariants: { variant: "secondary", size: "medium" },
  },
);

export type ButtonStyleProps = VariantProps<typeof buttonStyles>;
