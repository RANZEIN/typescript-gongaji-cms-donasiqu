"use client";

import type { ComponentProps, ReactNode } from "react";
import { Heading, type HeadingProps } from "react-aria-components";
import { tv } from "tailwind-variants";
import { cx } from "@/lib/utils";

const cardVariants = tv({
	base: "relative text-(length:--control-font-size) [--gutter:--spacing(4)]",
	variants: {
		size: {
			md: "ui-card [--card-padding:var(--ui-padding,--spacing(4))]",
			none: "",
			custom: "ui-card",
		},
		fill: {
			default: "bg-card text-foreground",
			gray: "bg-muted text-foreground",
			none: "",
		},
		border: {
			true: "ring-1 ring-(--card-ring)",
			false: "",
		},
		shadow: {
			true: "shadow-(--card-shadow)",
			false: "",
		},
	},
	defaultVariants: {
		size: "md",
		fill: "default",
		border: true,
		shadow: true,
	},
});

type CardSize = "md" | "custom" | "none";
type CardFill = "default" | "gray" | "none";

interface CardProps {
	size?: CardSize;
	fill?: CardFill;
	border?: boolean;
	shadow?: boolean;
	className?: string;
	children: ReactNode;
}

export const Card = ({
	size = "md",
	fill = "default",
	border = true,
	shadow = true,
	className,
	...rest
}: ComponentProps<"div"> & CardProps) => (
	<div
		data-slot="card"
		className={cardVariants({ size, fill, border, shadow, className })}
		{...rest}
	/>
);

const cardHeaderVariants = tv({
	base: "pb-(--gutter)",
	variants: {
		direction: {
			column: "flex-col",
			row: "flex-row",
		},
		justify: {
			start: "justify-start",
			end: "justify-end",
			center: "justify-center",
		},
		gap: {
			"1": "gap-1",
			"2": "gap-2",
			"3": "gap-3",
			"4": "gap-4",
		},
		flexNone: {
			true: "",
			false: "flex",
		},
	},
	defaultVariants: {
		direction: "column",
		justify: "start",
		gap: "2",
		flexNone: false,
	},
});

interface CardHeaderProps extends ComponentProps<"div"> {
	direction?: "column" | "row";
	justify?: "start" | "end" | "center";
	flexNone?: boolean;
	gap?: "1" | "2" | "3" | "4";
}
export const CardHeader = ({
	direction = "column",
	justify = "start",
	flexNone = false,
	gap = "2",
	className,
	...props
}: CardHeaderProps) => {
	const classes = cardHeaderVariants({
		direction,
		justify,
		gap,
		flexNone,
		className,
	});

	return <div data-slot="card-header" className={classes} {...props} />;
};

const cardTitleVariants = tv({
	base: "text-balance text-foreground",
	variants: {
		size: {
			sm: "text-sm md:text-base/6",
			md: "text-base/6 md:text-lg/6",
			lg: "text-lg/6 md:text-xl/6",
			xl: "text-xl/6 md:text-2xl/6",
		},
		weight: {
			medium: "font-medium",
			semibold: "font-semibold",
			bold: "font-bold",
		},
	},
	defaultVariants: {
		size: "lg",
		weight: "semibold",
	},
});
interface CardTitleProps extends HeadingProps {
	level?: number;
	text?: string;
	size?: "sm" | "md" | "lg" | "xl";
	weight?: "medium" | "semibold" | "bold";
	ref?: React.Ref<HTMLHeadingElement>;
}
export const CardTitle = ({
	level = 2,
	text,
	size = "lg",
	weight = "semibold",
	className,
	ref,
	...props
}: CardTitleProps) => {
	return (
		<Heading
			slot="title"
			ref={ref}
			className={cardTitleVariants({
				size,
				weight,
				className,
			})}
			{...props}
		/>
	);
};

const cardDescriptionVariants = tv({
	base: "text-pretty text-muted-foreground leading-relaxed",
	variants: {
		size: {
			sm: "text-sm",
			base: "text-base",
			lg: "text-lg",
		},
	},
	defaultVariants: {
		size: "sm",
	},
});
interface CardDescriptionProps extends Omit<ComponentProps<"p">, "children"> {
	text?: string;
	size?: "sm" | "base" | "lg";
	children?: ReactNode;
}
export const CardDescription = ({
	text,
	size = "sm",
	className,
	children,
	...props
}: CardDescriptionProps) => {
	const classes = cardDescriptionVariants({
		size,
		className,
	});

	return (
		<p data-slot="card-description" className={classes} {...props}>
			{text || children}
		</p>
	);
};

const cardBodyVariants = tv({
	base: "flex flex-col",
	variants: {
		gap: {
			"1": "gap-1",
			"2": "gap-2",
			"3": "gap-3",
			"4": "gap-4",
		},
	},
	defaultVariants: {
		gap: "3",
	},
});
interface CardBodyProps extends Omit<ComponentProps<"div">, "children"> {
	gap?: "1" | "2" | "3" | "4";
	children: ReactNode;
}
export const CardBody = ({
	gap = "3",
	className,
	children,
	...props
}: CardBodyProps) => {
	const classes = cardBodyVariants({
		gap,
		className,
	});

	return (
		<div data-slot="card-content" className={classes} {...props}>
			{children}
		</div>
	);
};

type CardFooterProps = ComponentProps<"div">;
export const CardFooter = ({ className, ...props }: CardFooterProps) => (
	<div
		data-slot="card-footer"
		className={cx("pt-(--gutter)", className)}
		{...props}
	/>
);
