import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "bg-ink-50 text-ink-700",
        success: "bg-success-100 text-success-600",
        warning: "bg-warning-100 text-warning-600",
        info: "bg-info-100 text-info-600",
        purple: "bg-purple-100 text-purple-600",
        danger: "bg-danger-100 text-danger-600",
        outline: "border border-ink-100 text-ink-700 bg-white",
        primary: "bg-primary-100 text-primary-800",
        accent: "bg-accent-500/10 text-accent-600",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
export type { BadgeProps };
