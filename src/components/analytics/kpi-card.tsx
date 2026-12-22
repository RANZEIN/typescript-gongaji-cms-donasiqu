import { Button } from "#/components/jk/button";
import { KPI_TICKS, type Kpi } from "#/data/analytics";
import { cx } from "#/lib/utils";

/** Classe de fond de chaque barrette : les paliers remplis, puis le gris. */
function tickClasses(ticks: Kpi["ticks"]) {
	const filled = ticks.flatMap(([count, tone]) =>
		Array<string>(count).fill(tone),
	);
	return [
		...filled,
		...Array<string>(Math.max(0, KPI_TICKS - filled.length)).fill(
			"bg-border-strong",
		),
	];
}

/**
 * Indicateur, calque sur la maquette Axon (carte de 132px de haut) :
 *   - un filet vertical colore a gauche, termine en haut par un point ;
 *   - le libelle, puis la valeur et sa variation sur la meme ligne ;
 *   - un bouton d'options a droite ;
 *   - le sous-titre ;
 *   - une jauge de 78 barrettes de 2x13px en bas.
 */
export function KpiCard({ kpi }: { kpi: Kpi }) {
	return (
		<article className="relative min-h-33 overflow-hidden rounded-xl bg-card pb-10 ring-1 ring-border">
			{/* Filet d'accent : de 27px du haut jusqu'au bas de la jauge, point en tete. */}
			<span
				aria-hidden="true"
				className={cx("absolute top-6.75 bottom-4.25 left-4.25 w-px", kpi.tone)}
			>
				<span
					className={cx(
						"absolute -top-0.75 -left-0.75 size-1.75 rounded-full",
						kpi.tone,
					)}
				/>
			</span>

			<div className="flex flex-col gap-2.5 pt-4.25 pr-5 pl-6.25">
				<div className="flex items-start justify-between gap-3">
					<div className="flex min-w-0 flex-col gap-1.5">
						<h3 className="text-sm font-medium text-muted-foreground">
							{kpi.label}
						</h3>
						<p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm">
							<span className="text-title-foreground tabular-nums">
								{kpi.value}
							</span>
							<span
								className={cx(
									"inline-flex items-center gap-0.5 tabular-nums",
									kpi.positive ? "text-success-text" : "text-destructive-text",
								)}
							>
								<span
									aria-hidden="true"
									className="iconify ph--arrow-up-right size-3"
								/>
								{kpi.change}
							</span>
						</p>
					</div>
					<Button
						variant="outline"
						aria-label={`${kpi.label} options`}
						className="h-8 w-8.25 shrink-0 rounded-[7px] p-0 shadow-none"
					>
						<span
							aria-hidden="true"
							className="iconify ph--dots-three-vertical-bold size-4.5 text-muted-foreground/60"
						/>
					</Button>
				</div>
				<p className="text-sm text-muted-foreground">{kpi.hint}</p>
			</div>

			{/* Jauge : 78 barrettes reparties sur la largeur, comme la maquette. */}
			<span
				aria-hidden="true"
				className="absolute right-4.5 bottom-4 left-4 flex h-3.25 justify-between"
			>
				{tickClasses(kpi.ticks).map((tone, i) => (
					<span
						// biome-ignore lint/suspicious/noArrayIndexKey: barrettes de position fixe
						key={i}
						className={cx(
							"h-full w-0.5 rounded-[1px] shadow-[inset_0_1.5px_1.5px_rgb(255_255_255/0.25)]",
							tone,
						)}
					/>
				))}
			</span>
		</article>
	);
}
