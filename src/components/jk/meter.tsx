"use client";

import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { Label } from "react-aria-components/Label";
import type { MeterProps as MeterPrimitiveProps } from "react-aria-components/Meter";
import { Meter as MeterPrimitive } from "react-aria-components/Meter";
import { tv } from "tailwind-variants";
import { cx } from "@/lib/utils";

const meterVariants = tv({
	slots: {
		track:
			"h-1.5 w-full overflow-hidden rounded-full bg-muted forced-colors:bg-[ButtonFace] forced-colors:outline forced-colors:outline-1",
		fill: "h-full rounded-full transition-[width] duration-300 ease-(--ease-out) motion-reduce:transition-none forced-colors:bg-[Highlight]",
	},
	variants: {
		variant: {
			primary: { fill: "bg-primary" },
			success: { fill: "bg-success" },
			warning: { fill: "bg-warning" },
			destructive: { fill: "bg-destructive" },
		},
		size: {
			sm: { track: "h-1" },
			md: { track: "h-1.5" },
			lg: { track: "h-2.5" },
		},
	},
	defaultVariants: { variant: "primary", size: "md" },
});

type MeterVariant = "primary" | "success" | "warning" | "destructive";

interface MeterProps extends Omit<MeterPrimitiveProps, "children"> {
	/** Libelle visible, relie au meter par React Aria (son nom accessible). */
	label?: React.ReactNode;
	/** Affiche la valeur formatee a cote du libelle. */
	showValue?: boolean;
	/**
	 * Couleur fixe. Sans elle, le remplissage passe de success a warning puis
	 * destructive a mesure que la valeur approche `maxValue` : c'est le role
	 * d'un meter (une valeur dans un intervalle connu), pas d'une barre de
	 * progression.
	 */
	variant?: MeterVariant;
	/**
	 * Seuils (en %) pour la couleur automatique. Inverser le sens avec
	 * `highIsGood` (batterie, force d'un mot de passe).
	 */
	thresholds?: { warning: number; destructive: number };
	/** Quand une valeur haute est bonne : les couleurs s'inversent. */
	highIsGood?: boolean;
	size?: "sm" | "md" | "lg";
	/** Contenu sous la barre (aide, detail). */
	children?: React.ReactNode;
}

const autoVariant = (
	percentage: number,
	{ warning, destructive }: { warning: number; destructive: number },
	highIsGood: boolean,
): MeterVariant => {
	const p = highIsGood ? 100 - percentage : percentage;
	return p >= destructive
		? "destructive"
		: p >= warning
			? "warning"
			: "success";
};

const Meter = ({
	label,
	showValue = true,
	variant,
	thresholds = { warning: 70, destructive: 90 },
	highIsGood = false,
	size,
	className,
	children,
	...props
}: MeterProps) => {
	return (
		<MeterPrimitive
			{...props}
			data-slot="meter"
			className={composeRenderProps(className, (className) =>
				cx("flex w-full flex-col gap-2", className),
			)}
		>
			{({ percentage, valueText }) => {
				const resolved =
					variant ?? autoVariant(percentage, thresholds, highIsGood);
				const { track, fill } = meterVariants({ variant: resolved, size });
				return (
					<>
						{(label || showValue) && (
							<div className="flex items-center justify-between gap-3 text-sm">
								{label && (
									<Label className="font-medium text-title-foreground">
										{label}
									</Label>
								)}
								{showValue && (
									<span className="ms-auto text-muted-foreground tabular-nums">
										{valueText}
									</span>
								)}
							</div>
						)}
						<div className={track()}>
							<div
								data-variant={resolved}
								className={fill()}
								style={{ width: `${percentage}%` }}
							/>
						</div>
						{children}
					</>
				);
			}}
		</MeterPrimitive>
	);
};

export type { MeterProps };
export { Meter };
