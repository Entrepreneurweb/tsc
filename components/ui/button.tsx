import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/btn inline-flex items-center justify-center gap-2.5 font-sans font-medium tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-4 focus-visible:ring-offset-cream disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-[1.05em] [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-1",
  {
    variants: {
      variant: {
        solid: "bg-ink text-cream hover:bg-clay rounded-[2px]",
        clay: "bg-clay text-cream hover:bg-clay-deep rounded-[2px]",
        outline:
          "border border-ink text-ink hover:bg-ink hover:text-cream rounded-[2px]",
        "outline-cream":
          "border border-cream/40 text-cream hover:bg-cream hover:text-ink rounded-[2px]",
        link: "px-0 text-ink uppercase tracking-[0.18em] text-[0.74rem] font-semibold border-b border-ink/30 hover:border-clay hover:text-clay rounded-none pb-1",
      },
      size: {
        default: "h-12 px-7 text-[0.82rem] uppercase tracking-[0.14em]",
        lg: "h-14 px-9 text-[0.84rem] uppercase tracking-[0.16em]",
        link: "",
      },
    },
    defaultVariants: { variant: "solid", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  ),
);
Button.displayName = "Button";

export { Button, buttonVariants };
