import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
	// Shared controls use Gemini’s sky fill and a separate link color.
	"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold ring-offset-background transition-[background-color,color,box-shadow,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hp-electric focus-visible:ring-offset-2 active:not-disabled:scale-[0.96] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 btn-hp-smooth",
	{
		variants: {
			variant: {
				default: "bg-sky-action text-ink hover:bg-sky-hover rounded-hp-pill",
				navy: "bg-hp-deep text-white hover:bg-hp-electric rounded-hp-pill",
				pillGhost: "bg-transparent border border-hp-electric text-hp-electric hover:bg-hp-soft rounded-hp-pill",
				secondary: "bg-secondary text-ink hover:bg-hp-soft rounded-hp-pill",
				outline: "bg-transparent border border-hairline-strong text-ink hover:bg-hp-soft hover:border-hp-electric rounded-hp-pill",
				destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-hp-pill",
				ghost: "bg-transparent text-current hover:bg-hp-soft hover:text-ink rounded-hp-pill",
				link: "text-hp-electric underline-offset-4 hover:underline",
			},
			size: {
				default: "h-11 px-7 py-2 text-sm",
				sm: "h-11 px-4 py-1.5",
				lg: "h-12 px-8 py-3",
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
