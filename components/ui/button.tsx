import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "group/button inline-flex items-center justify-center gap-2 rounded-lg text-body-sm font-medium whitespace-nowrap pressable disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-primary text-on-primary hover:bg-primary-container",
        secondary: "bg-surface text-text-primary border border-outline-variant hover:border-text-muted",
        /** Sits on imagery: a translucent sheet rather than a border. */
        glass: "bg-surface/55 text-text-primary hover:bg-surface/80",
        ghost: "text-text-secondary hover:bg-text-primary/5 hover:text-text-primary",
      },
      size: {
        sm: "h-9 px-3.5",
        md: "h-11 px-5",
        icon: "size-11 lg:size-10",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

/** shadcn/ui button on this site's tokens. */
export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} data-slot="button" {...props} />;
}
