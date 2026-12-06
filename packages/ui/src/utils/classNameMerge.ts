import { twMerge } from "tailwind-merge";
import { clsx, type ClassValue } from "clsx";

// clsx:
// input example: "p-4", isActive && "bg-blue-600", undefined, ["border", "rounded"] p-8
// gets turned into
// isActive true  → "p-4 bg-blue-600 border rounded p-8"
// isActive false → "p-4 border rounded p-8"

// twMerge:
// removes conflicting classes, like "p-4" and "p-8"
// since p-8 is last, it takes dominance, so
// we end with
// isActive true  → "bg-blue-600 border rounded p-8"
// isActive false → "border rounded p-8"
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
