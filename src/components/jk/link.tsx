"use client";

import {
	Link as LinkPrimitive,
	type LinkProps as LinkPrimitiveProps,
} from "react-aria-components";

import { cx } from "@/lib/utils";
import { type ButtonSize, type ButtonVariant, buttonVariants } from "./button";

type UnderlineOffset = "none" | "1" | "2" | "3" | "4" | "8";

interface BaseLinkProps {
	className?: string;
	underlined?: boolean;
	underlineOffset?: UnderlineOffset;
	disabled?: boolean;
	children?: React.ReactNode;
}

type ConditionalLinkProps =
	| {
			asButton: true;
			variant?: ButtonVariant;
			size?: ButtonSize;
	  }
	| {
			asButton?: false;
			variant?: never;
			size?: never;
	  };

export type LinkProps = {
	ref?: React.RefObject<HTMLAnchorElement>;
} & BaseLinkProps &
	ConditionalLinkProps;

const underlineOffsetClasses: Record<UnderlineOffset, string> = {
	none: "",
	"1": "underline-offset-1",
	"2": "underline-offset-2",
	"3": "underline-offset-3",
	"4": "underline-offset-4",
	"8": "underline-offset-8",
};

export const Link = ({
	ref,
	className,
	underlined = false,
	underlineOffset = "none",
	disabled = false,
	asButton = false,
	children,
	...props
}: LinkPrimitiveProps & LinkProps) => {
	const underlineOffsetClass = underlineOffset
		? underlineOffsetClasses[underlineOffset]
		: "";
	const underlineClass = underlined
		? cx("underline", underlineOffsetClass)
		: "";

	const { variant, size, ...restProps } = props;

	const finalClassName = asButton
		? buttonVariants({
				variant,
				size,
				className: cx(underlineClass, className),
			})
		: cx(underlineClass, className);

	return (
		<LinkPrimitive
			ref={ref}
			className={finalClassName}
			isDisabled={disabled}
			{...restProps}
		>
			{children}
		</LinkPrimitive>
	);
};
