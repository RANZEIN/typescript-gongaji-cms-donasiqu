export function BrandLogo() {
	return (
		<a
			href="/"
			className="flex items-center gap-2.5"
			aria-label="DonasiQu home"
		>
			<img
				src="/donasiqu-logogram.svg"
				alt=""
				aria-hidden="true"
				className="size-7 shrink-0"
			/>
			<span className="text-base font-semibold tracking-tight text-title-foreground">
				DonasiQu
			</span>
		</a>
	);
}
