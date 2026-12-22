import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
	// Controls: JetBrains Mono. Three CTA grammars only — pill primary,
	// 16px quiet (secondary/outline/ghost), underline text link.
	"inline-flex items-center justify-center gap-2 font-mono text-base font-normal ring-offset-background transition-[background-color,color,border-color,box-shadow,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:not-disabled:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 btn-hp-smooth",
	{
		variants: {
			variant: {
				default: "bg-lc-canvas text-lc-ink border border-lc-canvas hover:bg-lc-navy rounded-hp-pill",
				navy: "bg-sky-action text-lc-canvas border border-transparent hover:bg-sky-hover rounded-hp-pill",
				pillGhost: "bg-transparent border border-hp-electric text-hp-electric hover:bg-hp-soft rounded-hp-md",
				secondary: "bg-lc-slate text-lc-light border border-lc-stroke/40 hover:bg-lc-navy rounded-hp-md",
				outline: "bg-transparent border border-hairline-strong text-ink hover:bg-hp-soft hover:border-hp-electric rounded-hp-md",
				destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-hp-pill",
				ghost: "bg-transparent text-current hover:bg-lc-slate/60 hover:text-lc-light rounded-hp-md",
				link: "text-hp-electric underline-offset-4 hover:underline",
			},
			size: {
				default: "h-12 px-6 py-2.5 text-base",
				sm: "h-11 px-4 py-2 text-base",
				lg: "h-[54px] px-7 py-3 text-base",
				icon: "h-11 w-11",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
		},
	},
);

export interface ButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement>,
		VariantProps<typeof buttonVariants> {
	asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
	({ className, variant, size, asChild = false, ...props }, ref) => {
		const Comp = asChild ? Slot : "button";
		return (
			<Comp
				className={cn(buttonVariants({ variant, size, className }))}
				data-variant={variant ?? "default"}
				ref={ref}
				{...props}
			/>
		);
	},
);
Button.displayName = "Button";

export { Button, buttonVariants };
