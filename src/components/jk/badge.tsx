import { tv, type VariantProps } from "tailwind-variants";

/**
 * Variantes du badge, a la shadcn. `success`, `warning` et `info` sont les
 * couleurs que jk-board ajoute : fond teinte, texte lisible (--*-text).
 */
export const badgeVariants = tv({
	base: "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden whitespace-nowrap border px-2 py-0.5 text-xs font-medium transition-[color,box-shadow] [&>svg]:pointer-events-none [&>svg]:size-3",
	variants: {
		variant: {
			default: "border-transparent bg-primary text-primary-foreground",
			secondary: "border-transparent bg-muted text-title-foreground",
			destructive:
				"border-transparent bg-destructive text-destructive-foreground",
			outline: "border-border text-foreground",
			success: "border-transparent bg-success/12 text-success-text",
			warning: "border-transparent bg-warning/14 text-warning-text",
			info: "border-transparent bg-info/12 text-info-text",
		},
		radius: {
			default: "rounded-(--badge-radius,var(--radius-ui))",
			none: "rounded-none",
			full: "rounded-full",
		},
	},
	defaultVariants: {
		variant: "default",
		radius: "default",
	},
});

export type BadgeVariants = VariantProps<typeof badgeVariants>;

export interface BadgeProps
	extends React.ComponentProps<"span">,
		BadgeVariants {}

export const Badge = ({ className, variant, radius, ...props }: BadgeProps) => (
	<span
		data-slot="badge"
		className={badgeVariants({ variant, radius, className })}
		{...props}
	/>
);
