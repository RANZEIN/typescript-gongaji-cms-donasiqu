import { BarChart } from "#/components/jk/bar-chart";
import { Card } from "#/components/jk/card";
import type { ChartConfig } from "#/components/jk/chart";
import { dailyRuns, numberFormat, totalRuns } from "#/data/analytics";
import { CardHeading } from "./card-heading";

const config = {
	automated: { label: "Donasi Lunas", color: "chart-1" },
	// Teinte claire de chart-2, melangee a la surface de la carte : suit le theme.
	reviewed: {
		label: "Guest Checkout",
		color: "color-mix(in oklab, var(--chart-2) 45%, var(--card))",
	},
	failed: { label: "Kadaluarsa / Gagal", color: "var(--destructive)" },
} satisfies ChartConfig;

const compact = (value: number) =>
	value === 0 ? "0" : `${Math.round(value / 1000)}k`;

function Legend() {
	return (
		<ul className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-sm text-muted-foreground">
			{Object.entries(config).map(([key, item]) => (
				<li key={key} className="flex items-center gap-1.5">
					<span
						aria-hidden="true"
						className="h-1 w-2.5 rounded-full"
						style={{
							background: item.color.startsWith("chart-")
								? `var(--${item.color})`
								: item.color,
						}}
					/>
					{item.label}
				</li>
			))}
		</ul>
	);
}

export function RunsChartCard() {
	return (
		<Card className="flex min-w-0 flex-col overflow-hidden">
			<CardHeading
				title="Aktivitas donasi harian"
				description={`${numberFormat.format(totalRuns)} transaksi · harian`}
				action={<Legend />}
			/>
			<BarChart
				data={dailyRuns}
				dataKey="day"
				config={config}
				type="stacked"
				legend={false}
				barCategoryGap={3}
				containerHeight={260}
				valueFormatter={compact}
				yAxisProps={{ width: 32 }}
				xAxisProps={{ minTickGap: 24 }}
				tooltipProps={{ cursor: { fill: "var(--overlay-light)" } }}
			/>
		</Card>
	);
}
