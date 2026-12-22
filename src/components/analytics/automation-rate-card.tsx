import { Card } from "#/components/jk/card";
import { Meter, type MeterProps } from "#/components/jk/meter";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
} from "#/components/jk/select";
import { numberFormat, workflowRates } from "#/data/analytics";
import { CardHeading } from "./card-heading";

const filters = [
	{ id: "all", label: "All workflows" },
	{ id: "finance", label: "Finance" },
	{ id: "support", label: "Support" },
	{ id: "sales", label: "Sales" },
];

/** Un taux eleve est bon : vert au-dessus de 90 %, orange sous 60 %. */
function tone(rate: number): MeterProps["variant"] {
	if (rate >= 90) return "success";
	if (rate >= 60) return "primary";
	return "warning";
}

export function AutomationRateCard() {
	return (
		<Card className="flex min-w-0 flex-col">
			<CardHeading
				title="Automation rate by workflow"
				description="Share of runs finished without a person"
				action={
					<Select
						aria-label="Filter workflows"
						defaultSelectedKey="all"
						className="w-40"
					>
						<SelectTrigger size="sm" />
						<SelectContent items={filters}>
							{(item) => <SelectItem id={item.id}>{item.label}</SelectItem>}
						</SelectContent>
					</Select>
				}
			/>

			<ul className="flex flex-col">
				{workflowRates.map((w) => (
					<li
						key={w.name}
						className="flex flex-col gap-1.5 py-2 text-sm sm:flex-row sm:items-center sm:gap-3"
					>
						{/* Sur mobile, le nom et les chiffres passent au-dessus de la barre. */}
						<div className="flex items-center justify-between gap-3 sm:w-48 sm:shrink-0">
							<span className="truncate text-foreground">{w.name}</span>
							<span className="text-muted-foreground tabular-nums sm:hidden">
								<span className="text-foreground">{w.rate}%</span> ·{" "}
								{numberFormat.format(w.runs)} runs
							</span>
						</div>
						<Meter
							aria-label={`${w.name} automation rate`}
							value={w.rate}
							showValue={false}
							variant={tone(w.rate)}
							className="min-w-0 flex-1"
						/>
						<span className="hidden w-12 text-right text-foreground tabular-nums sm:block">
							{w.rate}%
						</span>
						<span className="hidden w-22 text-right text-muted-foreground tabular-nums sm:block">
							{numberFormat.format(w.runs)} runs
						</span>
					</li>
				))}
			</ul>
		</Card>
	);
}
