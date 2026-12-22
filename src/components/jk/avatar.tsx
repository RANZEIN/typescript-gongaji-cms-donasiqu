"use client";

import { cx } from "@/lib/utils";

type AvatarSize = "default" | "xs" | "sm" | "md" | "lg" | "xl";
type AvatarRadius = "none" | "default" | "full";

interface BaseAvatarProps {
	size?: AvatarSize;
	radius?: AvatarRadius;
	className?: string;
}

interface AvatarImageProps
	extends BaseAvatarProps,
		React.ImgHTMLAttributes<HTMLImageElement> {
	src: string;
	alt?: string;
}

interface AvatarPlaceholderProps extends BaseAvatarProps {
	src?: never;
	text?: string | null;
	children?: React.ReactNode;
}

type AvatarProps = AvatarImageProps | AvatarPlaceholderProps;

/** Avatar : une image, ou des initiales sur fond `bg-muted` (couleur via className). */
const Avatar = ({
	size = "default",
	radius = "full",
	className,
	...props
}: AvatarProps &
	Omit<React.ComponentPropsWithoutRef<"img" | "span">, "radius">) => {
	// Size mapping for image avatars
	const imageSizes: Record<AvatarSize, string> = {
		default: "avatar-md",
		xs: "avatar-xs",
		sm: "avatar-sm",
		md: "avatar-md",
		lg: "avatar-lg",
		xl: "avatar-xl",
	};

	// Size mapping for placeholder avatars
	const placeholderSizes: Record<AvatarSize, string> = {
		default: "avatar-placeholder-md",
		xs: "avatar-placeholder-xs",
		sm: "avatar-placeholder-sm",
		md: "avatar-placeholder-md",
		lg: "avatar-placeholder-lg",
		xl: "avatar-placeholder-xl",
	};

	// Radius mapping
	const radii: Record<AvatarRadius, string> = {
		none: "",
		default: "rounded-ui",
		full: "rounded-full",
	};

	// Check if this is an image avatar
	if ("src" in props && props.src) {
		const {
			src,
			alt = "",
			...restProps
		} = props as AvatarImageProps & React.ComponentPropsWithoutRef<"img">;

		return (
			<img
				src={src}
				alt={alt}
				data-slot="avatar"
				className={cx(
					imageSizes[size] ?? imageSizes.default,
					"object-cover",
					radii[radius] ?? radii.full,
					className,
				)}
				{...restProps}
			/>
		);
	}

	// This is a placeholder avatar
	const { text, children, ...restProps } = props as AvatarPlaceholderProps &
		React.ComponentPropsWithoutRef<"span">;

	// For placeholder, use radius prop if "none", otherwise use radius prop from parent
	const placeholderRadius =
		radius === "none" ? "" : (radii[radius] ?? radii.full);

	return (
		<span
			data-slot="avatar"
			className={cx(
				"avatar-placeholder",
				placeholderSizes[size] ?? placeholderSizes.default,
				"bg-muted font-medium text-title-foreground",
				placeholderRadius,
				className,
			)}
			{...restProps}
		>
			{text ? text : children}
		</span>
	);
};

export type { AvatarProps, AvatarSize, AvatarRadius };
export { Avatar };
