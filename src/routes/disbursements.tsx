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
import { currencyFormat } from "#/data/campaigns";
import {
	DISBURSEMENT_STATUS_META,
	type DisbursementItem,
	type DisbursementStatus,
	disbursementKpis,
	initialDisbursements,
} from "#/data/operations";
import { useAuth } from "#/hooks/use-auth";

export const Route = createFileRoute("/disbursements")({
	component: DisbursementsPage,
});

const statusFilters = [
	{ id: "all", label: "Semua status" },
	{ id: "submitted", label: "Submitted" },
	{ id: "under_review", label: "Under Review" },
	{ id: "processing", label: "Processing" },
	{ id: "disbursed", label: "Disbursed" },
	{ id: "revision_required", label: "Revision Required" },
	{ id: "rejected", label: "Rejected" },
];

function DisbursementsPage() {
	const { user } = useAuth();
	const isAdmin = user?.role !== "mitra";
	const [items, setItems] = useState<DisbursementItem[]>(initialDisbursements);
	const [search, setSearch] = useState("");
	const [statusFilter, setStatusFilter] = useState("all");

	const filtered = useMemo(() => {
		const q = search.trim().toLowerCase();
		return items.filter((d) => {
			if (statusFilter !== "all" && d.status !== statusFilter) return false;
			if (
				q &&
				!d.campaignTitle.toLowerCase().includes(q) &&
				!d.campaigner.toLowerCase().includes(q) &&
				!d.id.toLowerCase().includes(q)
			) {
				return false;
			}
			return true;
		});
	}, [items, search, statusFilter]);

	function updateStatus(id: string, status: DisbursementStatus) {
		setItems((prev) => prev.map((d) => (d.id === id ? { ...d, status } : d)));
	}

	return (
		<div className="mx-auto flex w-full max-w-7xl min-w-0 flex-col gap-4">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
				<div className="flex flex-col gap-1">
					<h1 className="text-base font-medium tracking-tight text-title-foreground">
						Pencairan Dana
					</h1>
					<p className="text-sm text-muted-foreground">
						{isAdmin
							? "Review permohonan pencairan bertahap dengan kontrol maker-checker dan bukti realisasi."
							: "Ajukan penyaluran dana campaign sesuai tahapan RAB dan pantau status transfer."}
					</p>
				</div>
				{!isAdmin && (
					<Button size="sm" className="self-start sm:self-auto">
						<span aria-hidden="true" className="iconify ph--plus size-4" />
						Ajukan Pencairan
					</Button>
				)}
			</div>

			<section
				aria-label="Ringkasan pencairan"
				className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4"
			>
				{disbursementKpis.map((kpi) => (
					<KpiCard key={kpi.label} kpi={kpi} />
				))}
			</section>

			<Card className="flex min-w-0 flex-col gap-4">
				<div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
					<div className="shrink-0">
						<h2 className="text-base font-medium tracking-tight text-title-foreground">
							Antrean &amp; Histori Pencairan
						</h2>
						<p className="text-sm text-muted-foreground">
							Menampilkan {filtered.length} dari {items.length} permohonan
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
									aria-label="Cari pencairan"
									className="ps-8"
								/>
							</InputGroup>
						</div>

						<Select
							aria-label="Filter status pencairan"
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
						const meta = DISBURSEMENT_STATUS_META[item.status];
						return (
							<div key={item.id} className="flex flex-col gap-2 py-3.5">
								<div className="flex items-center justify-between gap-2">
									<span className="font-mono text-xs text-muted-foreground">
										{item.id} · {item.requestedAt}
									</span>
									<Badge variant={meta.variant} radius="full">
										{meta.label}
									</Badge>
								</div>
								<div className="flex items-baseline justify-between gap-2">
									<span className="text-sm font-medium text-title-foreground">
										{item.campaignTitle}
									</span>
									<span className="whitespace-nowrap text-sm font-semibold text-foreground tabular-nums">
										{currencyFormat.format(item.amount)}
									</span>
								</div>
								<span className="text-xs text-muted-foreground">
									{item.stage} · {item.bankInfo}
								</span>
								{item.checkerNote && (
									<p className="rounded-lg bg-(--section-bg) px-2.5 py-1.5 text-xs text-muted-foreground">
										{item.checkerNote}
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
									Campaign &amp; Tahap
								</th>
								<th className="py-2.5 pr-4 font-medium">Rekening Tujuan</th>
								<th className="py-2.5 pr-4 font-medium">Nominal</th>
								<th className="py-2.5 pr-4 font-medium">Status</th>
								{isAdmin && (
									<th className="py-2.5 text-right font-medium">Aksi</th>
								)}
							</tr>
						</thead>
						<tbody className="divide-y divide-border">
							{filtered.map((item) => {
								const meta = DISBURSEMENT_STATUS_META[item.status];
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
													{item.stage} · {item.requestedAt}
												</span>
												{item.checkerNote && (
													<span className="text-xs text-muted-foreground">
														Catatan: {item.checkerNote}
													</span>
												)}
											</div>
										</td>
										<td className="py-3 pr-4 align-top text-xs text-muted-foreground">
											{item.bankInfo}
										</td>
										<td className="whitespace-nowrap py-3 pr-4 align-top font-medium text-foreground tabular-nums">
											{currencyFormat.format(item.amount)}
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
															textValue="Processing"
															onAction={() =>
																updateStatus(item.id, "processing")
															}
														>
															<MenuLabel>Approve &amp; Processing</MenuLabel>
														</MenuItem>
														<MenuItem
															textValue="Disbursed"
															onAction={() =>
																updateStatus(item.id, "disbursed")
															}
														>
															<MenuLabel>Tandai Disbursed</MenuLabel>
														</MenuItem>
														<MenuItem
															textValue="Minta Revisi"
															onAction={() =>
																updateStatus(item.id, "revision_required")
															}
														>
															<MenuLabel>Minta Revisi</MenuLabel>
														</MenuItem>
														<MenuSeparator />
														<MenuItem
															variant="destructive"
															textValue="Tolak"
															onAction={() => updateStatus(item.id, "rejected")}
														>
															<MenuLabel>Tolak Pencairan</MenuLabel>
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
