import type { HeadingProps, TextProps } from "react-aria-components";
import { Button as RAC_Button } from "react-aria-components/Button";
import { Dialog as RAC_Dialog } from "react-aria-components/Dialog";
import { Heading } from "react-aria-components/Heading";
import { cx } from "@/lib/utils";
import { Button, type ButtonProps } from "./button";

const Dialog = ({
	role = "dialog",
	className,
	...props
}: React.ComponentProps<typeof RAC_Dialog>) => {
	return (
		<RAC_Dialog
			data-slot="dialog"
			role={role}
			className={cx(
				"peer/dialog group/dialog relative flex min-h-0 flex-col outline outline-hidden [--gutter:--spacing(6)] sm:[--gutter:--spacing(8)]",
				className,
			)}
			{...props}
		/>
	);
};

const DialogTrigger = ({ className, ...props }: ButtonProps) => (
	<RAC_Button className={cx("cursor-pointer", className)} {...props} />
);

interface DialogHeaderProps extends Omit<React.ComponentProps<"div">, "title"> {
	title?: string;
	description?: string;
	paddingNone?: boolean;
}

const DialogHeader = ({
	className,
	paddingNone = false,
	title,
	description,
	children,
	...props
}: DialogHeaderProps) => {
	return (
		<div
			{...props}
			data-slot="dialog-header"
			className={cx(
				"relative bg-(--section-bg)",
				// `shrink-0` keeps the header at its natural height instead of being
				// squeezed when the body content is taller than the dialog.
				"flex shrink-0 flex-col items-start gap-1.5",
				{
					"px-(--gutter) py-[calc(var(--gutter)-(--spacing(3)))]": !paddingNone,
				},
				className,
			)}
		>
			{title && <DialogTitle>{title}</DialogTitle>}
			{description && <DialogDescription>{description}</DialogDescription>}
			{!title && typeof children === "string" ? (
				<DialogTitle>{children}</DialogTitle>
			) : (
				children
			)}
		</div>
	);
};

interface DialogTitleProps extends HeadingProps {
	ref?: React.Ref<HTMLHeadingElement>;
}
const DialogTitle = ({ className, ref, ...props }: DialogTitleProps) => (
	<Heading
		slot="title"
		ref={ref}
		className={cx(
			"text-balance font-semibold text-foreground text-lg/6 sm:text-base/6",
			className,
		)}
		{...props}
	/>
);

interface DialogDescriptionProps extends TextProps {
	ref?: React.Ref<HTMLDivElement>;
}
const DialogDescription = ({
	className,
	ref,
	...props
}: DialogDescriptionProps) => (
	<p
		data-slot="description"
		className={cx(
			"text-pretty text-base/6 text-muted-foreground group-disabled:opacity-50 sm:text-sm/6",
			className,
		)}
		ref={ref}
		{...props}
	/>
);

type DialogBodyProps = React.ComponentProps<"div">;
const DialogBody = ({ className, ...props }: DialogBodyProps) => (
	<div
		data-slot="dialog-body"
		className={cx(
			// `relative` is load-bearing: it makes the body the containing block for
			// absolutely positioned descendants. Form controls (checkbox, radio,
			// switch, …) render their real <input> inside a `position: absolute`
			// visually-hidden span. Without a positioned scroll container, those
			// spans resolve their containing block on the `relative` <Dialog> and so
			// escape this element's clipping — their boxes then count as scrollable
			// overflow on the dialog *and* on the modal/sheet shell. The shell is
			// `overflow: clip/hidden`, so that overflow is invisible, yet the browser
			// still scrolls it to reveal a newly focused input: pressing a checkbox
			// near the bottom shoved the header/footer/body out of the clipped box
			// with no way to scroll back.
			"relative flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain",
			"px-(--gutter) py-4",
			className,
		)}
		{...props}
	/>
);

interface DialogFooterProps extends React.ComponentProps<"div"> {
	justify?: "start" | "end" | "between" | "center";
}
const DialogFooter = ({
	className,
	justify = "end",
	...props
}: DialogFooterProps) => {
	return (
		<div
			data-slot="dialog-footer"
			className={cx(
				"bg-(--section-bg)",
				// `relative` for the same containing-block reason as the body, and
				// `shrink-0` so the footer stays pinned at its natural height.
				"relative shrink-0",
				"dialog-footer gap-2",
				{
					"justify-start": justify === "start",
					"justify-end": justify === "end",
					"justify-between": justify === "between",
					"justify-center": justify === "center",
				},
				className,
			)}
			{...props}
		/>
	);
};

const DialogClose = ({ variant = "outline", ref, ...props }: ButtonProps) => {
	return <Button variant={variant} slot="close" ref={ref} {...props} />;
};

interface CloseButtonIndicatorProps extends Omit<ButtonProps, "children"> {
	className?: string;
	isDismissable?: boolean | undefined;
}

const DialogCloseIcon = ({
	className,
	isDismissable,
	...props
}: CloseButtonIndicatorProps) => {
	return isDismissable ? (
		<Button
			{...props}
			size="icon-sm"
			aria-label="Close"
			slot="close"
			className={cx("close absolute top-1 right-1 z-50", className)}
			variant="ghost"
		>
			<span aria-hidden="true" className="iconify ph--x text-sm" />
		</Button>
	) : null;
};

export type {
	DialogHeaderProps,
	DialogTitleProps,
	DialogBodyProps,
	DialogFooterProps,
	DialogDescriptionProps,
	CloseButtonIndicatorProps,
};
export {
	Dialog,
	DialogClose,
	DialogTrigger,
	DialogHeader,
	DialogTitle,
	DialogDescription,
	DialogBody,
	DialogFooter,
	DialogCloseIcon,
};
