"use client";

import type { ComponentProps } from "react";
import { Keyboard as RAC_Keyboard } from "react-aria-components";
import { tv } from "tailwind-variants";

/**
 * Kbd variant configuration
 */
const kbdVariants = tv({
	base: "inline-flex items-center justify-center gap-1 rounded-ui bg-muted font-mono font-medium text-muted-foreground select-none",
	variants: {
		size: {
			none: "",
			default: "kbd-md",
			xs: "kbd-xs",
			sm: "kbd-sm",
			lg: "kbd-lg",
			xl: "kbd-xl",
		},
	},
	defaultVariants: {
		size: "default",
	},
});

export interface KeyboardProps extends ComponentProps<typeof RAC_Keyboard> {
	size?: "none" | "default" | "xs" | "sm" | "lg" | "xl";
	className?: string;
	children: React.ReactNode;
}

export const Keyboard = ({
	size = "default",
	className,
	...rest
}: KeyboardProps) => (
	<RAC_Keyboard
		data-slot="kbd"
		className={kbdVariants({ size, className })}
		{...rest}
	/>
);

/** Alias shadcn. */
export const Kbd = Keyboard;
