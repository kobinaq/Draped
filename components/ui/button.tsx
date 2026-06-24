import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "dark";
  size?: "sm" | "md" | "lg" | "icon";
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md border font-medium transition focus:outline-none focus:ring-2 focus:ring-crimson/40 disabled:pointer-events-none disabled:opacity-50",
        variant === "primary" && "border-crimson bg-crimson text-white hover:bg-[#982f3c]",
        variant === "secondary" && "border-ink/15 bg-silk text-ink hover:bg-bone",
        variant === "ghost" && "border-transparent bg-transparent text-inherit hover:bg-black/5",
        variant === "dark" && "border-white/15 bg-white text-ink hover:bg-bone",
        size === "sm" && "h-9 px-3 text-sm",
        size === "md" && "h-11 px-4 text-sm",
        size === "lg" && "h-12 px-5 text-base",
        size === "icon" && "h-10 w-10 p-0",
        className
      )}
      {...props}
    />
  );
}
