export function BrandLogo() {
	return (
		<a href="/" className="flex items-center gap-2" aria-label="Axon home">
			<span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs">
				<span
					aria-hidden="true"
					className="iconify ph--lightning-fill size-4"
				/>
			</span>
			<span className="text-base font-semibold tracking-tight text-title-foreground">
				Axon
			</span>
		</a>
	);
}
