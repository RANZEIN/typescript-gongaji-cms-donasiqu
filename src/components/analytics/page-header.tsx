import { Button } from "#/components/jk/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
} from "#/components/jk/select";
import { Switch } from "#/components/jk/switch";

const periods = [
	{ id: "7d", label: "7 hari terakhir" },
	{ id: "30d", label: "30 hari terakhir" },
	{ id: "90d", label: "90 hari terakhir" },
];

export function PageHeader() {
	return (
		<div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
			<div className="flex flex-col gap-1">
				<h1 className="text-base font-medium tracking-tight text-title-foreground">
					Overview Crowdfunding
				</h1>
				<p className="text-sm text-muted-foreground">
					Ringkasan penggalangan dana, antrean verifikasi KYC/KYB, pencairan,
					dan kepatuhan laporan DonasiQu.
				</p>
			</div>

			<div className="flex flex-wrap items-center gap-2.5">
				<Select
					aria-label="Period"
					defaultSelectedKey="30d"
					className="w-full sm:w-44"
				>
					<SelectTrigger
						size="sm"
						prefix={
							<span
								aria-hidden="true"
								className="iconify ph--calendar-blank flex size-4"
							/>
						}
					/>
					<SelectContent items={periods}>
						{(item) => <SelectItem id={item.id}>{item.label}</SelectItem>}
					</SelectContent>
				</Select>
				<Switch size="xs" className="gap-x-2 text-sm">
					Bandingkan
				</Switch>
				<Button variant="outline" size="sm" className="ms-auto sm:ms-0">
					<span
						aria-hidden="true"
						className="iconify ph--download-simple size-4"
					/>
					Export
				</Button>
			</div>
		</div>
	);
}
