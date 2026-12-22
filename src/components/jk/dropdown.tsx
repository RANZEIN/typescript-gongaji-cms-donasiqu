"use client";

import { createContext, use } from "react";
import type {
	ListBoxItemProps,
	ListBoxSectionProps,
	SeparatorProps,
	TextProps,
} from "react-aria-components";
import {
	Collection,
	composeRenderProps,
	Header,
	ListBoxSection,
	ListBoxItem as Rac_ListBoxItem,
	Separator,
	Text,
} from "react-aria-components";
import { tv } from "tailwind-variants";
import { cx } from "@/lib/utils";
import { Keyboard } from "./keyboard";

// ============================================================================
// Indicateur de selection
// ============================================================================

/**
 * Comment un item signale qu'il est selectionne :
 * - `check` : une coche, seulement sur l'item selectionne ;
 * - `dot` : un point, seulement sur l'item selectionne ;
 * - `checkbox` : une case, cochee ou non, sur chaque item ;
 * - `radio` : un bouton radio, plein ou vide, sur chaque item ;
 * - `none` : rien (la couleur de l'item suffit, ou l'indicateur est ailleurs).
 */
type ItemIndicatorType = "check" | "dot" | "checkbox" | "radio" | "none";
type ItemIndicatorPosition = "start" | "end";

interface ItemIndicatorOptions {
	indicator?: ItemIndicatorType;
	/** Remplace la coche (ou le point) par votre propre marque. */
	indicatorIcon?: React.ReactNode;
	indicatorPosition?: ItemIndicatorPosition;
}

/**
 * Configure l'indicateur de tous les items d'une liste (Select, ComboBox,
 * Menu...). Un item peut le surcharger avec les memes props.
 */
const ItemIndicatorContext = createContext<ItemIndicatorOptions>({});

const CheckMark = ({ className }: { className?: string }) => (
	<svg
		aria-hidden="true"
		viewBox="0 0 256 256"
		fill="currentColor"
		className={cx("size-3.5", className)}
	>
		<path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" />
	</svg>
);

/** Largeur reservee pour l'indicateur, en plus du padding de l'item. */
const INDICATOR_GUTTER = "1.5rem";

/**
 * Style a poser sur l'item : reserve la place de l'indicateur, que l'item soit
 * selectionne ou non. Rien ne bouge donc quand la selection change. Pose en
 * style (et non en classe) pour ne pas dependre de l'ordre des utilitaires.
 */
const itemIndicatorGutter = (
	position: ItemIndicatorPosition,
): React.CSSProperties =>
	position === "start"
		? { paddingInlineStart: `calc(var(--item-px) + ${INDICATOR_GUTTER})` }
		: { paddingInlineEnd: `calc(var(--item-px) + ${INDICATOR_GUTTER})` };

interface ItemIndicatorProps
	extends Required<Pick<ItemIndicatorOptions, "indicatorPosition">> {
	indicator: ItemIndicatorType;
	indicatorIcon?: React.ReactNode;
	isSelected: boolean;
}

/**
 * L'indicateur lui-meme, place en absolu dans la gouttiere reservee et aligne
 * sur la premiere ligne de l'item (meme avec une description).
 */
const ItemIndicator = ({
	indicator,
	indicatorIcon,
	indicatorPosition,
	isSelected,
}: ItemIndicatorProps) => {
	if (indicator === "none") return null;
	return (
		<span
			aria-hidden="true"
			data-slot="selection-indicator"
			data-indicator={indicator}
			data-position={indicatorPosition}
			data-selected={isSelected || undefined}
			className={cx(
				"pointer-events-none absolute top-(--item-py) flex h-lh w-4 items-center justify-center",
				indicatorPosition === "start" ? "start-(--item-px)" : "end-(--item-px)",
			)}
		>
			{indicator === "checkbox" ? (
				<span
					className={cx(
						"flex size-4 items-center justify-center rounded-(--radius-checkbox,4px) border transition-colors duration-(--duration-fast)",
						isSelected
							? "border-primary bg-primary text-primary-foreground"
							: "border-(--check-border) bg-(--checkbox-bg,transparent)",
					)}
				>
					{isSelected && (indicatorIcon ?? <CheckMark className="size-3" />)}
				</span>
			) : indicator === "radio" ? (
				<span
					className={cx(
						"flex size-4 items-center justify-center rounded-full border transition-colors duration-(--duration-fast)",
						isSelected
							? "border-primary bg-primary text-primary-foreground"
							: "border-(--check-border)",
					)}
				>
					{isSelected &&
						(indicatorIcon ?? (
							<span className="size-1.5 rounded-full bg-current" />
						))}
				</span>
			) : isSelected ? (
				(indicatorIcon ??
				(indicator === "dot" ? (
					<span className="size-1.5 rounded-full bg-current" />
				) : (
					<CheckMark />
				)))
			) : null}
		</span>
	);
};

/** Resout les options de l'item a partir de ses props et du contexte. */
const useItemIndicator = (
	props: ItemIndicatorOptions,
	defaults: Required<
		Pick<ItemIndicatorOptions, "indicator" | "indicatorPosition">
	>,
) => {
	const ctx = use(ItemIndicatorContext);
	return {
		indicator: props.indicator ?? ctx.indicator ?? defaults.indicator,
		indicatorIcon: props.indicatorIcon ?? ctx.indicatorIcon,
		indicatorPosition:
			props.indicatorPosition ??
			ctx.indicatorPosition ??
			defaults.indicatorPosition,
	};
};

const dropdownSectionStyles = tv({
	slots: {
		section: "col-span-full grid grid-cols-[auto_1fr]",
		header:
			"col-span-full px-3 py-2 font-medium text-muted-foreground text-sm/6 sm:px-(--menu-label-px) sm:py-1.5 sm:text-(length:--menu-label-fs)/3",
	},
});

const { section, header } = dropdownSectionStyles();

interface DropdownSectionProps<T> extends ListBoxSectionProps<T> {
	title?: string;
}

const DropdownSection = <T extends object>({
	className,
	children,
	title,
	...props
}: DropdownSectionProps<T>) => {
	return (
		<ListBoxSection {...props} className={section({ className })}>
			{title && <Header className={header()}>{title}</Header>}
			<Collection items={props.items}>{children}</Collection>
		</ListBoxSection>
	);
};

const dropdownItemStyles = tv({
	base: [
		"dropdown-item-base",
		"dropdown-item-base-vars",
		"min-w-0 [--mr-icon:--spacing(2.5)] sm:[--mr-icon:--spacing(2)]",
		"not-has-[[slot=description]]:items-center",
		"group relative cursor-default select-none",
		"outline-0",
		"text-base/6 text-(--control-text) sm:text-(length:--menu-item-fs)/6 forced-colors:text-[CanvasText]",
		"dropdown-item-grid",
		"dropdown-item-icon",
		"dropdown-item-keyboard",
		"dropdown-item-description",
		"dropdown-item-has-description",
		"dropdown-item-label",
		"dropdown-item-avatar",
		"dropdown-item-force-color",
		"dropdown-item-hover",
		"dropdown-item-disabled",
		"dropdown-item-selected",
	],
	variants: {
		variant: {
			default: "",
			destructive: [
				"dropdown-item-destructive text-(--dropdown-item-destructive-fg)",
			],
			warning: ["dropdown-item-warning text-(--dropdown-item-warning-fg)"],
		},
	},
});

interface DropdownItemProps extends ListBoxItemProps, ItemIndicatorOptions {
	variant?: "default" | "destructive" | "warning";
}

/**
 * Un option de Select, ComboBox ou MultiSelect. L'indicateur de selection est
 * une coche a droite par defaut ; sa place est toujours reservee.
 */
const DropdownItem = ({
	className,
	children,
	variant,
	style,
	indicator: indicatorProp,
	indicatorIcon: indicatorIconProp,
	indicatorPosition: indicatorPositionProp,
	...props
}: DropdownItemProps) => {
	const textValue =
		props.textValue ?? (typeof children === "string" ? children : undefined);
	const { indicator, indicatorIcon, indicatorPosition } = useItemIndicator(
		{
			indicator: indicatorProp,
			indicatorIcon: indicatorIconProp,
			indicatorPosition: indicatorPositionProp,
		},
		{ indicator: "check", indicatorPosition: "end" },
	);
	return (
		<Rac_ListBoxItem
			{...props}
			textValue={textValue}
			className={composeRenderProps(className, (className, renderProps) =>
				dropdownItemStyles({ ...renderProps, variant, className }),
			)}
			style={composeRenderProps(style, (style, { selectionMode }) => ({
				...(indicator === "none" || selectionMode === "none"
					? null
					: itemIndicatorGutter(indicatorPosition)),
				...style,
			}))}
		>
			{composeRenderProps(
				children,
				(children, { isSelected, selectionMode }) => (
					<>
						<ItemIndicator
							indicator={selectionMode === "none" ? "none" : indicator}
							indicatorIcon={indicatorIcon}
							indicatorPosition={indicatorPosition}
							isSelected={isSelected}
						/>
						{typeof children === "string" ? (
							<DropdownLabel>{children}</DropdownLabel>
						) : (
							children
						)}
					</>
				),
			)}
		</Rac_ListBoxItem>
	);
};

interface DropdownLabelProps extends TextProps {
	ref?: React.Ref<HTMLDivElement>;
}

const DropdownIcon = ({
	className,
	children,
	...props
}: React.HTMLAttributes<HTMLSpanElement>) => {
	return (
		<span
			slot="icon"
			data-slot="icon"
			className={cx("w-max flex items-center mr-(--mr-icon)", className)}
			{...props}
		>
			{children}
		</span>
	);
};

const DropdownLabel = ({ className, ref, ...props }: DropdownLabelProps) => (
	<Text
		slot="label"
		ref={ref}
		className={cx("col-start-2 text-sm", className)}
		{...props}
	/>
);

interface DropdownDescriptionProps extends TextProps {
	ref?: React.Ref<HTMLDivElement>;
}

const DropdownDescription = ({
	className,
	ref,
	...props
}: DropdownDescriptionProps) => (
	<Text
		slot="description"
		ref={ref}
		className={cx(
			"col-start-2 font-normal text-muted-foreground text-sm",
			className,
		)}
		{...props}
	/>
);

const DropdownSeparator = ({
	className,
	...props
}: Omit<SeparatorProps, "orientation">) => (
	<Separator
		orientation="horizontal"
		className={cx("col-span-full -mx-1 h-px bg-(--menu-separator)", className)}
		{...props}
	/>
);

type DropdownKeyboardProps = React.ComponentProps<typeof Keyboard> & {
	keys?: React.ReactNode;
};

const DropdownKeyboard = ({ className, ...props }: DropdownKeyboardProps) => {
	return (
		<Keyboard className={cx("absolute right-2 pl-2", className)} {...props} />
	);
};

export type {
	ItemIndicatorOptions,
	ItemIndicatorPosition,
	ItemIndicatorType,
	DropdownSectionProps,
	DropdownItemProps,
	DropdownLabelProps,
	DropdownDescriptionProps,
};
export {
	ItemIndicator,
	ItemIndicatorContext,
	itemIndicatorGutter,
	useItemIndicator,
	DropdownSeparator,
	DropdownItem,
	DropdownLabel,
	DropdownDescription,
	DropdownKeyboard,
	dropdownItemStyles,
	DropdownSection,
	dropdownSectionStyles,
	DropdownIcon,
};
