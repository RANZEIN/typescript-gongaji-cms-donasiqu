"use client";

import {
	Button as RACButton,
	type ButtonProps as RACButtonProps,
} from "react-aria-components/Button";
import { tv, type VariantProps } from "tailwind-variants";

/**
 * Variantes du bouton, a la shadcn : `variant` choisit le rendu, `size` la
 * taille, `radius` les coins. `success`, `warning` et `info` s'ajoutent aux variantes shadcn : ce
 * sont les couleurs que jk-board apporte en plus. Tout est en classes Tailwind.
 */
export const buttonVariants = tv({
	base: [
		"inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap text-sm font-medium outline-none select-none",
		"transition-[color,background-color,border-color,box-shadow] duration-150 ease-(--ease-out)",
		"focus-visible:ring-3 focus-visible:ring-ring/40 data-focus-visible:ring-3 data-focus-visible:ring-ring/40",
		"disabled:pointer-events-none disabled:opacity-60 data-disabled:pointer-events-none data-disabled:opacity-60",
		"[&_svg]:pointer-events-none [&_svg]:shrink-0",
	],
	variants: {
		variant: {
			default:
				"bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
			secondary: "bg-muted text-title-foreground hover:bg-muted/70",
			destructive:
				"bg-destructive text-destructive-foreground shadow-xs hover:bg-destructive/90",
			outline:
				"border border-border bg-(--control-raised) text-title-foreground shadow-(--shadow-button) hover:bg-(--control-raised-hover)",
			ghost:
				"text-foreground hover:bg-(--overlay-light) hover:text-title-foreground",
			link: "text-primary underline-offset-4 hover:underline",
			success: "bg-success text-white shadow-xs hover:bg-success/90",
			warning:
				"bg-warning text-(--on-solid-dark) shadow-xs hover:bg-warning/90",
			info: "bg-info text-white shadow-xs hover:bg-info/90",
		},
		size: {
			default: "h-10 px-4 has-[>svg]:px-3.5",
			xs: "h-7 gap-1 px-2.5 text-xs has-[>svg]:px-2",
			sm: "h-9 px-3.5 has-[>svg]:px-3",
			lg: "h-11 px-5.5 has-[>svg]:px-4.5",
			icon: "size-10",
			"icon-xs": "size-7 text-xs",
			"icon-sm": "size-9",
			"icon-lg": "size-11",
		},
		radius: {
			default: "rounded-(--radius-ui)",
			none: "rounded-none",
			full: "rounded-full",
		},
	},
	defaultVariants: {
		variant: "default",
		size: "default",
		radius: "default",
	},
});

export type ButtonVariants = VariantProps<typeof buttonVariants>;
export type ButtonVariant = NonNullable<ButtonVariants["variant"]>;
export type ButtonSize = NonNullable<ButtonVariants["size"]>;

export interface ButtonProps
	extends Omit<RACButtonProps, "className">,
		ButtonVariants {
	className?: string;
	ref?: React.Ref<HTMLButtonElement>;
}

export const Button = ({
	className,
	variant,
	size,
	radius,
	ref,
	...props
}: ButtonProps) => (
	<RACButton
		ref={ref}
		data-slot="button"
		{...props}
		className={buttonVariants({ variant, size, radius, className })}
	/>
);
