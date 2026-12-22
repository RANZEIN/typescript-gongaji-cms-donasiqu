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
	{ id: "all", label: "Semua kategori" },
	{ id: "tahfidz", label: "Tahfidz & Al-Qur'an" },
	{ id: "kemanusiaan", label: "Kemanusiaan" },
	{ id: "qursus", label: "Beasiswa Qursus" },
	{ id: "wakaf", label: "Wakaf & Sarana" },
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
				title="Progres target campaign aktif"
				description="Persentase dana terkumpul terhadap target RAB"
				action={
					<Select
						aria-label="Filter kategori"
						defaultSelectedKey="all"
						className="w-full sm:w-44"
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
						className="flex flex-col gap-1.5 py-2 text-sm xl:flex-row xl:items-center xl:gap-3"
					>
						{/* Di bawah xl (termasuk lg yang kolomnya sempit), nama dan angka di atas bar agar tidak overflow. */}
						<div className="flex items-center justify-between gap-3 xl:w-44 xl:shrink-0">
							<span className="min-w-0 truncate text-foreground">{w.name}</span>
							<span className="shrink-0 text-muted-foreground tabular-nums xl:hidden">
								<span className="text-foreground">{w.rate}%</span> ·{" "}
								{numberFormat.format(w.runs)} donatur
							</span>
						</div>
						<Meter
							aria-label={`${w.name} automation rate`}
							value={w.rate}
							showValue={false}
							variant={tone(w.rate)}
							className="min-w-0 flex-1"
						/>
						<span className="hidden w-12 shrink-0 text-right text-foreground tabular-nums xl:block">
							{w.rate}%
						</span>
						<span className="hidden w-26 shrink-0 text-right text-muted-foreground tabular-nums xl:block">
							{numberFormat.format(w.runs)} donatur
						</span>
					</li>
				))}
			</ul>
		</Card>
	);
}
