import { Card } from "#/components/jk/card";
import type { ChartConfig } from "#/components/jk/chart";
import { PieChart } from "#/components/jk/pie-chart";
import { teamHours, totalHoursSaved } from "#/data/analytics";
import { CardHeading } from "./card-heading";

const config = Object.fromEntries(
	teamHours.map((t) => [t.team, { label: t.team, color: t.color }]),
) satisfies ChartConfig;

const data = teamHours.map((t) => ({ name: t.team, hours: t.hours }));

const share = (hours: number) => Math.round((hours / totalHoursSaved) * 100);

export function TimeSavedCard() {
	return (
		<Card className="flex min-w-0 flex-col">
			<CardHeading
				title="Dana terkumpul per kategori"
				description="Distribusi program periode ini"
			/>

			<div className="relative mx-auto size-40">
				<PieChart
					data={data}
					dataKey="hours"
					nameKey="name"
					config={config}
					variant="donut"
					containerHeight={160}
					valueFormatter={(v) => `Rp ${v} jt`}
					pieProps={{ innerRadius: "72%", paddingAngle: 2, cornerRadius: 3 }}
					className="size-full"
				/>
				<div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
					<span className="text-xl font-medium tracking-tight text-title-foreground tabular-nums">
						{totalHoursSaved} jt
					</span>
					<span className="text-sm text-muted-foreground">terkumpul</span>
				</div>
			</div>

			<ul className="mt-4 flex flex-col">
				{teamHours.map((t) => (
					<li key={t.team} className="flex items-center gap-2 py-1.5 text-sm">
						<span
							aria-hidden="true"
							className="size-2.5 rounded-[3px]"
							style={{ background: `var(--${t.color})` }}
						/>
						<span className="min-w-0 flex-1 truncate text-muted-foreground">
							{t.team}
						</span>
						<span className="whitespace-nowrap text-right text-foreground tabular-nums">
							Rp {t.hours} jt
						</span>
						<span className="w-10 text-right text-muted-foreground tabular-nums">
							{share(t.hours)}%
						</span>
					</li>
				))}
			</ul>
		</Card>
	);
}
