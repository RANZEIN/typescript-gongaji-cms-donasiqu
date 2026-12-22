import { use } from "react";
import type {
	ButtonProps,
	MenuItemProps as MenuItemPrimitiveProps,
	MenuProps as MenuPrimitiveProps,
	MenuSectionProps as MenuSectionPrimitiveProps,
	MenuTriggerProps as MenuTriggerPrimitiveProps,
	SubmenuTriggerProps,
} from "react-aria-components";
import {
	Button,
	Collection,
	composeRenderProps,
	Header,
	MenuItem as MenuItemPrimitive,
	Menu as MenuPrimitive,
	MenuSection as MenuSectionPrimitive,
	MenuTrigger as MenuTriggerPrimitive,
	SubmenuTrigger as SubmenuTriggerPrimitive,
} from "react-aria-components";
import { tv, type VariantProps } from "tailwind-variants";
import { cx } from "@/lib/utils";
import {
	DropdownDescription,
	DropdownIcon,
	DropdownKeyboard,
	DropdownLabel,
	DropdownSeparator,
	dropdownItemStyles,
	dropdownSectionStyles,
	ItemIndicator,
	ItemIndicatorContext,
	type ItemIndicatorOptions,
	type ItemIndicatorType,
	itemIndicatorGutter,
} from "./dropdown";
import { PopoverContent, type PopoverContentProps } from "./popover";

const Menu = (props: MenuTriggerPrimitiveProps) => (
	<MenuTriggerPrimitive {...props} />
);

const MenuSubMenu = ({ delay = 0, ...props }: SubmenuTriggerProps) => (
	<SubmenuTriggerPrimitive {...props} delay={delay} />
);

interface MenuTriggerProps extends ButtonProps {
	ref?: React.Ref<HTMLButtonElement>;
}

const MenuTrigger = ({ className, ref, ...props }: MenuTriggerProps) => (
	<Button
		ref={ref}
		data-slot="menu-trigger"
		className={composeRenderProps(className, (className) =>
			cx(
				"relative inline text-left outline-hidden focus-visible:ring-1 focus-visible:ring-primary",
				"*:data-[slot=chevron]:size-5 sm:*:data-[slot=chevron]:size-4",
				className,
			),
		)}
		{...props}
	/>
);

interface MenuContentProps<T>
	extends MenuPrimitiveProps<T>,
		Pick<PopoverContentProps, "placement">,
		ItemIndicatorOptions {
	className?: string;
	popover?: Pick<
		PopoverContentProps,
		| "arrow"
		| "className"
		| "placement"
		| "offset"
		| "crossOffset"
		| "arrowBoundaryOffset"
		| "triggerRef"
		| "isOpen"
		| "onOpenChange"
		| "shouldFlip"
	>;
}

const menuContentStyles = tv({
	base: "grid max-h-[inherit] grid-cols-[auto_1fr] gap-y-1 overflow-y-auto overflow-x-hidden overscroll-contain outline-hidden *:[[role='group']+[role=group]]:mt-3",
});

const MenuContent = <T extends object>({
	className,
	placement,
	popover,
	indicator,
	indicatorIcon,
	indicatorPosition,
	...props
}: MenuContentProps<T>) => {
	return (
		<ItemIndicatorContext
			value={{ indicator, indicatorIcon, indicatorPosition }}
		>
			<PopoverContent
				className={composeRenderProps(popover?.className, (cls) =>
					cx("menu-surface min-w-32", cls),
				)}
				placement={placement}
				{...popover}
			>
				<MenuPrimitive
					data-slot="menu-content"
					className={menuContentStyles({ className: cx("p-0", className) })}
					{...props}
				/>
			</PopoverContent>
		</ItemIndicatorContext>
	);
};

interface MenuItemProps
	extends MenuItemPrimitiveProps,
		VariantProps<typeof dropdownItemStyles>,
		ItemIndicatorOptions {}

/**
 * Un item de menu. Quand le menu a un `selectionMode`, l'indicateur se place a
 * gauche par defaut (point en `single`, coche en `multiple`) et sa place est
 * reservee sur tous les items : les libelles restent alignes.
 */
const MenuItem = ({
	className,
	variant,
	children,
	style,
	indicator: indicatorProp,
	indicatorIcon: indicatorIconProp,
	indicatorPosition: indicatorPositionProp,
	...props
}: MenuItemProps) => {
	const textValue =
		props.textValue || (typeof children === "string" ? children : undefined);
	const ctx = use(ItemIndicatorContext);
	const explicit = indicatorProp ?? ctx.indicator;
	const options = {
		indicatorIcon: indicatorIconProp ?? ctx.indicatorIcon,
		indicatorPosition:
			indicatorPositionProp ?? ctx.indicatorPosition ?? "start",
	};
	// Prop de l'item, sinon reglage de la liste, sinon selon le mode :
	// un point en `single`, une coche en `multiple`.
	const resolve = (selectionMode: string): ItemIndicatorType =>
		selectionMode === "none"
			? "none"
			: (explicit ?? (selectionMode === "single" ? "dot" : "check"));
	return (
		<MenuItemPrimitive
			data-slot="menu-item"
			className={composeRenderProps(
				className,
				(className, { hasSubmenu, ...renderProps }) =>
					dropdownItemStyles({
						...renderProps,
						variant,
						className: hasSubmenu
							? cx(
									variant === "destructive" &&
										"dropdown-item-destructive text-(--dropdown-item-destructive-fg) **:text-(--dropdown-item-destructive-fg)",
									variant === "warning" &&
										"dropdown-item-warning text-(--dropdown-item-warning-fg) **:text-(--dropdown-item-warning-fg)",
									!variant && className,
									"text-muted-foreground",
								)
							: className,
					}),
			)}
			style={composeRenderProps(style, (style, { selectionMode }) => ({
				...(resolve(selectionMode) === "none"
					? null
					: itemIndicatorGutter(options.indicatorPosition)),
				...style,
			}))}
			textValue={textValue}
			{...props}
		>
			{(values) => (
				<>
					<ItemIndicator
						indicator={resolve(values.selectionMode)}
						indicatorIcon={options.indicatorIcon}
						indicatorPosition={options.indicatorPosition}
						isSelected={values.isSelected}
					/>

					{typeof children === "function" ? children(values) : children}

					{values.hasSubmenu ? (
						<svg
							xmlns="http://www.w3.org/2000/svg"
							aria-hidden="true"
							className="absolute right-2 fill-current size-3.5"
							width={32}
							height={32}
							viewBox="0 0 256 256"
						>
							<path d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" />
						</svg>
					) : null}
				</>
			)}
		</MenuItemPrimitive>
	);
};

export interface MenuHeaderProps extends React.ComponentProps<typeof Header> {
	separator?: boolean;
}

const MenuHeader = ({
	className,
	separator = false,
	...props
}: MenuHeaderProps) => (
	<Header
		className={cx(
			"col-span-full px-2.5 py-2 font-medium text-base sm:text-sm",
			separator && "-mx-1 border-b border-foreground/10 sm:px-3 sm:pb-2.5",
			className,
		)}
		{...props}
	/>
);

const { section, header } = dropdownSectionStyles();

interface MenuSectionProps<T> extends MenuSectionPrimitiveProps<T> {
	ref?: React.Ref<HTMLDivElement>;
	label?: string;
}

const MenuSection = <T extends object>({
	className,
	children,
	ref,
	...props
}: MenuSectionProps<T>) => {
	return (
		<MenuSectionPrimitive
			ref={ref}
			className={section({ className })}
			{...props}
		>
			{"label" in props && <Header className={header()}>{props.label}</Header>}
			<Collection items={props.items}>{children}</Collection>
		</MenuSectionPrimitive>
	);
};

const MenuSeparator = DropdownSeparator;
const MenuShortcut = DropdownKeyboard;
const MenuLabel = DropdownLabel;
const MenuDescription = DropdownDescription;
const MenuIcon = DropdownIcon;

export type {
	MenuContentProps,
	MenuTriggerProps,
	MenuItemProps,
	MenuSectionProps,
};
export {
	menuContentStyles,
	Menu,
	MenuShortcut,
	MenuContent,
	MenuHeader,
	MenuItem,
	MenuSection,
	MenuSeparator,
	MenuLabel,
	MenuDescription,
	MenuTrigger,
	MenuSubMenu,
	MenuIcon,
};
