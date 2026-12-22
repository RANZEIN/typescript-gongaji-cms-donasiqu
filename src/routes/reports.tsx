import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { KpiCard } from "#/components/analytics/kpi-card";
import { Badge } from "#/components/jk/badge";
import { Button } from "#/components/jk/button";
import { Card } from "#/components/jk/card";
import { Input, InputGroup, InputLeading } from "#/components/jk/input";
import {
	Menu,
	MenuContent,
	MenuItem,
	MenuLabel,
	MenuSeparator,
} from "#/components/jk/menu";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
} from "#/components/jk/select";
import { numberFormat } from "#/data/analytics";
import { currencyFormat } from "#/data/campaigns";
import {
	REPORT_STATUS_META,
	type ReportItem,
	type ReportStatus,
	initialReports,
	reportKpis,
} from "#/data/operations";
import { useAuth } from "#/hooks/use-auth";

export const Route = createFileRoute("/reports")({
	component: ReportsPage,
});

const statusFilters = [
	{ id: "all", label: "Semua status" },
	{ id: "submitted", label: "Menunggu Review" },
	{ id: "approved", label: "Dipublikasikan" },
	{ id: "revision_required", label: "Perlu Revisi" },
];

function ReportsPage() {
	const { user } = useAuth();
	const isAdmin = user?.role !== "mitra";
	const [items, setItems] = useState<ReportItem[]>(initialReports);
	const [search, setSearch] = useState("");
	const [statusFilter, setStatusFilter] = useState("all");

	const filtered = useMemo(() => {
		const q = search.trim().toLowerCase();
		return items.filter((r) => {
			if (statusFilter !== "all" && r.status !== statusFilter) return false;
			if (
				q &&
				!r.campaignTitle.toLowerCase().includes(q) &&
				!r.campaigner.toLowerCase().includes(q) &&
				!r.id.toLowerCase().includes(q)
			) {
				return false;
			}
			return true;
		});
	}, [items, search, statusFilter]);

	function updateStatus(id: string, status: ReportStatus) {
		setItems((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
	}

	return (
		<div className="mx-auto flex w-full max-w-7xl min-w-0 flex-col gap-4">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
				<div className="flex flex-col gap-1">
					<h1 className="text-base font-medium tracking-tight text-title-foreground">
						{isAdmin ? "Laporan Penggunaan Dana" : "Penggunaan Dana & Update"}
					</h1>
					<p className="text-sm text-muted-foreground">
						{isAdmin
							? "Verifikasi realisasi anggaran (RAB), bukti penyaluran, dan jumlah penerima manfaat."
							: "Catat realisasi penggunaan dana, unggah kwitansi, dan kabarkan progres ke donatur."}
					</p>
				</div>
				{!isAdmin && (
					<Button size="sm" className="self-start sm:self-auto">
						<span aria-hidden="true" className="iconify ph--plus size-4" />
						Kirim Laporan
					</Button>
				)}
			</div>

			<section
				aria-label="Ringkasan laporan"
				className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4"
			>
				{reportKpis.map((kpi) => (
					<KpiCard key={kpi.label} kpi={kpi} />
				))}
			</section>

			<Card className="flex min-w-0 flex-col gap-4">
				<div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
					<div className="shrink-0">
						<h2 className="text-base font-medium tracking-tight text-title-foreground">
							Daftar Laporan Realisasi
						</h2>
						<p className="text-sm text-muted-foreground">
							Menampilkan {filtered.length} dari {items.length} laporan
						</p>
					</div>

					<div className="flex flex-wrap items-center gap-2 xl:flex-nowrap">
						<div className="w-full sm:min-w-48 sm:flex-1 xl:w-64 xl:flex-none">
							<InputGroup size="sm" className="rounded-[10px]">
								<InputLeading absolute>
									<span
										aria-hidden="true"
										className="iconify ph--magnifying-glass size-3.5 text-muted-foreground"
									/>
								</InputLeading>
								<Input
									variant="unstyled"
									value={search}
									onChange={(e) => setSearch(e.target.value)}
									placeholder="Cari campaign, mitra, ID…"
									aria-label="Cari laporan"
									className="ps-8"
								/>
							</InputGroup>
						</div>

						<Select
							aria-label="Filter status laporan"
							selectedKey={statusFilter}
							onSelectionChange={(k) => setStatusFilter(String(k))}
							className="min-w-0 flex-1 sm:w-44 sm:flex-none"
						>
							<SelectTrigger size="sm" />
							<SelectContent items={statusFilters}>
								{(item) => <SelectItem id={item.id}>{item.label}</SelectItem>}
							</SelectContent>
						</Select>
					</div>
				</div>

				{/* Mobile Card List (< md) */}
				<div className="divide-y divide-border md:hidden">
					{filtered.map((item) => {
						const meta = REPORT_STATUS_META[item.status];
						return (
							<div key={item.id} className="flex flex-col gap-2 py-3.5">
								<div className="flex items-center justify-between gap-2">
									<span className="font-mono text-xs text-muted-foreground">
										{item.id} · {item.submittedAt}
									</span>
									<Badge variant={meta.variant} radius="full">
										{meta.label}
									</Badge>
								</div>
								<span className="text-sm font-medium text-title-foreground">
									{item.campaignTitle}
								</span>
								<span className="text-xs text-muted-foreground">
									{item.period} · {item.campaigner}
								</span>
								<div className="flex items-center justify-between gap-2 text-xs tabular-nums">
									<span className="font-medium text-foreground">
										Realisasi: {currencyFormat.format(item.realizedAmount)}
									</span>
									<span className="text-muted-foreground">
										{numberFormat.format(item.beneficiariesReached)} penerima ·{" "}
										{item.evidenceCount} bukti
									</span>
								</div>
								{item.notes && (
									<p className="rounded-lg bg-(--section-bg) px-2.5 py-1.5 text-xs text-muted-foreground">
										{item.notes}
									</p>
								)}
							</div>
						);
					})}
				</div>

				{/* Desktop Table (>= md) */}
				<div className="hidden overflow-x-auto md:block">
					<table className="w-full border-collapse text-left text-sm">
						<thead>
							<tr className="border-b border-border text-xs font-medium text-muted-foreground">
								<th className="py-2.5 pr-4 font-medium">
									Campaign &amp; Periode
								</th>
								<th className="py-2.5 pr-4 font-medium">RAB vs Realisasi</th>
								<th className="py-2.5 pr-4 font-medium">Dampak &amp; Bukti</th>
								<th className="py-2.5 pr-4 font-medium">Status</th>
								{isAdmin && (
									<th className="py-2.5 text-right font-medium">Aksi</th>
								)}
							</tr>
						</thead>
						<tbody className="divide-y divide-border">
							{filtered.map((item) => {
								const meta = REPORT_STATUS_META[item.status];
								return (
									<tr
										key={item.id}
										className="transition-colors hover:bg-(--overlay-lighter)"
									>
										<td className="py-3 pr-4 align-top">
											<div className="flex flex-col gap-0.5">
												<span className="font-medium text-title-foreground">
													{item.campaignTitle}
												</span>
												<span className="text-xs text-muted-foreground">
													<span className="font-mono">{item.id}</span> ·{" "}
													{item.period} · {item.campaigner}
												</span>
												{item.notes && (
													<span className="text-xs text-destructive-text">
														Catatan: {item.notes}
													</span>
												)}
											</div>
										</td>
										<td className="whitespace-nowrap py-3 pr-4 align-top text-xs tabular-nums">
											<div className="flex flex-col gap-0.5">
												<span className="font-medium text-foreground">
													{currencyFormat.format(item.realizedAmount)}
												</span>
												<span className="text-muted-foreground">
													Target RAB:{" "}
													{currencyFormat.format(item.plannedAmount)}
												</span>
											</div>
										</td>
										<td className="whitespace-nowrap py-3 pr-4 align-top text-xs text-muted-foreground tabular-nums">
											{numberFormat.format(item.beneficiariesReached)} penerima
											· {item.evidenceCount} bukti
										</td>
										<td className="py-3 pr-4 align-top">
											<Badge variant={meta.variant} radius="full">
												{meta.label}
											</Badge>
										</td>
										{isAdmin && (
											<td className="py-3 text-right align-top">
												<Menu>
													<Button
														variant="ghost"
														size="icon-xs"
														aria-label={`Aksi ${item.id}`}
													>
														<span
															aria-hidden="true"
															className="iconify ph--dots-three-vertical-bold size-4"
														/>
													</Button>
													<MenuContent
														popover={{ placement: "bottom end" }}
														className="min-w-48"
													>
														<MenuItem
															textValue="Approve untuk Publik"
															onAction={() => updateStatus(item.id, "approved")}
														>
															<MenuLabel>Approve &amp; Publikasikan</MenuLabel>
														</MenuItem>
														<MenuSeparator />
														<MenuItem
															variant="destructive"
															textValue="Minta Revisi"
															onAction={() =>
																updateStatus(item.id, "revision_required")
															}
														>
															<MenuLabel>Minta Revisi Bukti</MenuLabel>
														</MenuItem>
													</MenuContent>
												</Menu>
											</td>
										)}
									</tr>
								);
							})}
						</tbody>
					</table>
				</div>
			</Card>
		</div>
	);
}
