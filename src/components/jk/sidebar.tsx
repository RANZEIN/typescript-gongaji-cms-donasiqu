"use client";

import { createContext, type ReactNode, useContext, useReducer } from "react";
import { Button as RAC_Button } from "react-aria-components";
import { cx } from "@/lib/utils";
import { type ButtonProps, buttonVariants } from "./button";

/** Bouton de commande : les variantes et tailles du bouton. */
type TriggerProps = ButtonProps;

const triggerClass = (
	variant: ButtonProps["variant"],
	size: ButtonProps["size"],
	className: string,
) => buttonVariants({ variant, size, className });

type SidebarContextProps = {
	isOpenSidebar: boolean;
	isResizedSidebar: boolean;
	openSidebar?: () => void;
	closeSidebar?: () => void;
	toggleSidebar?: () => void;
	resizeSidebar?: () => void;
};

const INITIAL_STATE: SidebarContextProps = {
	isOpenSidebar: false,
	isResizedSidebar: false,
};

type SidebarAction = { type: "TOGGLE" | "OPEN" | "CLOSE" | "RESIZE" };

const sidebarReducer = (
	state: SidebarContextProps,
	action: SidebarAction,
): SidebarContextProps => {
	switch (action.type) {
		case "TOGGLE":
			return { ...state, isOpenSidebar: !state.isOpenSidebar };
		case "OPEN":
			return { ...state, isOpenSidebar: true };
		case "CLOSE":
			return { ...state, isOpenSidebar: false };
		case "RESIZE":
			return { ...state, isResizedSidebar: !state.isResizedSidebar };
		default:
			return state;
	}
};

const SidebarContext = createContext<SidebarContextProps>(INITIAL_STATE);

const useSidebarContext = () => {
	const sidebarCntxt = useContext(SidebarContext);

	if (sidebarCntxt === null) {
		throw Error("Error on context");
	}

	return sidebarCntxt;
};

const SidebarProvider = ({ children }: { children: ReactNode }) => {
	const [state, dispatch] = useReducer(sidebarReducer, INITIAL_STATE);

	const openSidebar = () => {
		dispatch({
			type: "OPEN",
		});
	};
	const closeSidebar = () => {
		dispatch({
			type: "CLOSE",
		});
	};
	const toggleSidebar = () => {
		dispatch({
			type: "TOGGLE",
		});
	};

	const resizeSidebar = () => {
		dispatch({
			type: "RESIZE",
		});
	};

	return (
		<SidebarContext.Provider
			value={{
				isOpenSidebar: state.isOpenSidebar,
				isResizedSidebar: state.isResizedSidebar,
				openSidebar,
				closeSidebar,
				toggleSidebar,
				resizeSidebar,
			}}
		>
			{children}
		</SidebarContext.Provider>
	);
};

const SidebarOverlayElement = ({
	isBlured,
	isStatic,
	className,
	...props
}: React.ComponentProps<"div"> & {
	isBlured?: boolean;
	isStatic?: boolean;
}) => {
	const { isOpenSidebar, closeSidebar } = useSidebarContext();

	const closeSidebar_ = () => {
		if (!isStatic) closeSidebar?.();
	};
	return (
		<div
			data-state={isOpenSidebar ? "open" : "close"}
			className={cx(
				"fixed inset-0 z-40 bg-(--backdrop)",
				isBlured ? "backdrop-blur-sm" : "",
				className,
			)}
			{...props}
		>
			<button
				type="button"
				aria-label="Close sidebar"
				onClick={closeSidebar_}
				data-state={isOpenSidebar ? "open" : "close"}
				className={
					"outline-none ring-0 before:absolute before:inset-0 appearance-none bg-transparent"
				}
			/>
		</div>
	);
};

const SidebarToggler = ({
	variant = "ghost",
	className,
	size = "icon-sm",
	...props
}: TriggerProps) => {
	const { toggleSidebar } = useSidebarContext();
	return (
		<RAC_Button
			onPress={() => toggleSidebar?.()}
			className={triggerClass(variant, size, `group ${className ?? ""}`)}
			{...props}
		/>
	);
};

const SidebarClose = ({
	variant,
	className,
	size = "icon-sm",
	...props
}: TriggerProps) => {
	const { closeSidebar } = useSidebarContext();
	return (
		<RAC_Button
			onPress={closeSidebar}
			className={triggerClass(variant, size, `group ${className ?? ""}`)}
			{...props}
		/>
	);
};

const SidebarResizer = ({
	variant = "ghost",
	className,
	size = "icon-sm",
	...props
}: TriggerProps) => {
	const { resizeSidebar } = useSidebarContext();
	return (
		<RAC_Button
			onPress={resizeSidebar}
			className={triggerClass(variant, size, `group ${className ?? ""}`)}
			{...props}
		/>
	);
};

const SidebarBase = ({
	children,
	...props
}: React.ComponentProps<"aside"> & { children: ReactNode }) => {
	const { isResizedSidebar, isOpenSidebar } = useSidebarContext();
	return (
		<aside
			data-state={isOpenSidebar ? "open" : "close"}
			data-resized={isResizedSidebar ? "true" : null}
			{...props}
		>
			{children}
		</aside>
	);
};

export {
	SidebarProvider,
	useSidebarContext,
	SidebarOverlayElement,
	SidebarBase,
	SidebarClose,
	SidebarResizer,
	SidebarToggler,
};
