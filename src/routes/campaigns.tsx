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
import { Meter } from "#/components/jk/meter";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
} from "#/components/jk/select";
import { numberFormat } from "#/data/analytics";
import {
	type CampaignItem,
	type CampaignStatus,
	STATUS_META,
	campaignKpis,
	currencyFormat,
	initialCampaigns,
} from "#/data/campaigns";
import { useAuth } from "#/hooks/use-auth";

export const Route = createFileRoute("/campaigns")({
	component: CampaignsPage,
});

const statusFilters = [
	{ id: "all", label: "Semua status" },
	{ id: "live", label: "Live" },
	{ id: "submitted", label: "Submitted" },
	{ id: "under_review", label: "Under Review" },
	{ id: "revision_required", label: "Revision Required" },
	{ id: "scheduled", label: "Scheduled" },
	{ id: "paused", label: "Paused" },
	{ id: "closed", label: "Closed" },
];

const categoryFilters = [
	{ id: "all", label: "Semua kategori" },
	{ id: "Tahfidz & Al-Qur'an", label: "Tahfidz & Al-Qur'an" },
	{ id: "Kemanusiaan", label: "Kemanusiaan" },
	{ id: "Beasiswa Qursus", label: "Beasiswa Qursus" },
	{ id: "Wakaf & Sarana", label: "Wakaf & Sarana" },
];

function meterVariant(percent: number) {
	if (percent >= 90) return "success" as const;
	if (percent >= 50) return "primary" as const;
	return "warning" as const;
}

function CampaignsPage() {
	const { user } = useAuth();
	const isAdmin = user?.role !== "mitra";
	const [campaigns, setCampaigns] = useState<CampaignItem[]>(initialCampaigns);
	const [search, setSearch] = useState("");
	const [statusFilter, setStatusFilter] = useState<string>("all");
	const [categoryFilter, setCategoryFilter] = useState<string>("all");
	const [selected, setSelected] = useState<CampaignItem | null>(null);

	const filtered = useMemo(() => {
		const q = search.trim().toLowerCase();
		return campaigns.filter((c) => {
			if (statusFilter !== "all" && c.status !== statusFilter) return false;
			if (categoryFilter !== "all" && c.category !== categoryFilter) {
				return false;
			}
			if (
				q &&
				!c.title.toLowerCase().includes(q) &&
				!c.campaigner.name.toLowerCase().includes(q) &&
				!c.id.toLowerCase().includes(q)
			) {
				return false;
			}
			return true;
		});
	}, [campaigns, search, statusFilter, categoryFilter]);

	function updateStatus(id: string, nextStatus: CampaignStatus) {
		setCampaigns((prev) =>
			prev.map((item) =>
				item.id === id ? { ...item, status: nextStatus } : item,
			),
		);
		setSelected((prev) =>
			prev && prev.id === id ? { ...prev, status: nextStatus } : prev,
		);
	}

	return (
		<div className="mx-auto flex w-full max-w-7xl min-w-0 flex-col gap-4">
			{/* Page Header — konsisten dengan PageHeader Overview */}
			<div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
				<div className="flex flex-col gap-1">
					<h1 className="text-base font-medium tracking-tight text-title-foreground">
						{isAdmin ? "Manajemen Campaign" : "Campaign Saya"}
					</h1>
					<p className="text-sm text-muted-foreground">
						{isAdmin
							? "Kurasi, moderasi, dan pemantauan lifecycle campaign penggalangan dana DonasiQu."
							: "Kelola draft, pantau status review, progres dana, dan ajukan campaign baru."}
					</p>
				</div>

				<div className="flex flex-wrap items-center gap-2">
					<Button variant="outline" size="sm">
						<span
							aria-hidden="true"
							className="iconify ph--download-simple size-4"
						/>
						Export
					</Button>
					<Button size="sm">
						<span aria-hidden="true" className="iconify ph--plus size-4" />
						Buat Campaign
					</Button>
				</div>
			</div>

			{/* 4 KPI Cards — menggunakan KpiCard yang sama */}
			<section
				aria-label="Ringkasan campaign"
				className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4"
			>
				{campaignKpis.map((kpi) => (
					<KpiCard key={kpi.label} kpi={kpi} />
				))}
			</section>

			{/* Main Campaign Table Card */}
			<Card className="flex min-w-0 flex-col gap-4">
				<div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
					<div className="shrink-0">
						<h2 className="text-base font-medium tracking-tight text-title-foreground">
							Daftar &amp; Antrean Moderasi Campaign
						</h2>
						<p className="text-sm text-muted-foreground">
							Menampilkan {filtered.length} dari {campaigns.length} campaign
						</p>
					</div>

					<div className="flex flex-wrap items-center gap-2 xl:flex-nowrap">
						<div className="w-full sm:min-w-48 sm:flex-1 xl:w-60 xl:flex-none">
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
									placeholder="Cari judul, ID, mitra…"
									aria-label="Cari campaign"
									className="ps-8"
								/>
							</InputGroup>
						</div>

						<Select
							aria-label="Filter status"
							selectedKey={statusFilter}
							onSelectionChange={(k) => setStatusFilter(String(k))}
							className="min-w-0 flex-1 sm:w-40 sm:flex-none"
						>
							<SelectTrigger size="sm" />
							<SelectContent items={statusFilters}>
								{(item) => <SelectItem id={item.id}>{item.label}</SelectItem>}
							</SelectContent>
						</Select>

						<Select
							aria-label="Filter kategori"
							selectedKey={categoryFilter}
							onSelectionChange={(k) => setCategoryFilter(String(k))}
							className="min-w-0 flex-1 sm:w-44 sm:flex-none"
						>
							<SelectTrigger size="sm" />
							<SelectContent items={categoryFilters}>
								{(item) => <SelectItem id={item.id}>{item.label}</SelectItem>}
							</SelectContent>
						</Select>
					</div>
				</div>

				{/* Mobile Card List (< md) — mencegah tabel terpotong & teks terjepit */}
				<div className="divide-y divide-border md:hidden">
					{filtered.length === 0 ? (
						<p className="py-10 text-center text-sm text-muted-foreground">
							Tidak ada campaign yang cocok dengan filter saat ini.
						</p>
					) : (
						filtered.map((item) => {
							const pct = Math.min(
								100,
								Math.round((item.collected / item.target) * 100),
							);
							const meta = STATUS_META[item.status];
							return (
								<div key={item.id} className="flex flex-col gap-3 py-3.5">
									<div className="flex items-center justify-between gap-2">
										<div className="flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">
											<span className="font-mono">{item.id}</span>
											<span>·</span>
											<span className="truncate">{item.category}</span>
										</div>
										<Badge variant={meta.variant} radius="full">
											{meta.label}
										</Badge>
									</div>

									<div className="flex flex-col gap-1">
										<button
											type="button"
											onClick={() => setSelected(item)}
											className="cursor-pointer text-left text-sm font-medium text-title-foreground transition-colors hover:text-primary"
										>
											{item.title}
										</button>
										<div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
											<span>{item.campaigner.name}</span>
											{item.campaigner.verified && (
												<span
													title="Terverifikasi KYC/KYB"
													className="iconify ph--seal-check-fill size-3.5 text-primary"
												/>
											)}
											<span>·</span>
											<span>{item.campaigner.type}</span>
										</div>
									</div>

									<div className="flex flex-col gap-1.5">
										<Meter
											aria-label={`${item.title} progress`}
											value={pct}
											showValue={false}
											variant={meterVariant(pct)}
										/>
										<div className="flex items-center justify-between gap-2 text-xs tabular-nums">
											<span className="whitespace-nowrap font-medium text-foreground">
												{currencyFormat.format(item.collected)}
											</span>
											<span className="whitespace-nowrap text-muted-foreground">
												{pct}% · {numberFormat.format(item.donors)} donatur
											</span>
										</div>
									</div>

									<div className="flex items-center justify-between gap-2 pt-0.5">
										<span className="text-xs text-muted-foreground">
											Sisa {item.daysLeft} hari
										</span>
										<div className="inline-flex items-center gap-1">
											<Button
												variant="outline"
												size="xs"
												onPress={() => setSelected(item)}
											>
												Detail
											</Button>
											{isAdmin && (
												<Menu>
													<Button
														variant="ghost"
														size="icon-xs"
														aria-label={`Moderasi ${item.title}`}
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
															textValue="Approve & Publish"
															onAction={() => updateStatus(item.id, "live")}
														>
															<MenuLabel>Approve &amp; Publish</MenuLabel>
														</MenuItem>
														<MenuItem
															textValue="Jadwalkan"
															onAction={() =>
																updateStatus(item.id, "scheduled")
															}
														>
															<MenuLabel>Jadwalkan Tayang</MenuLabel>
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
															textValue="Jeda Campaign"
															onAction={() => updateStatus(item.id, "paused")}
														>
															<MenuLabel>Jeda (Pause)</MenuLabel>
														</MenuItem>
														<MenuItem
															variant="destructive"
															textValue="Tutup Campaign"
															onAction={() => updateStatus(item.id, "closed")}
														>
															<MenuLabel>Tutup Campaign</MenuLabel>
														</MenuItem>
													</MenuContent>
												</Menu>
											)}
										</div>
									</div>
								</div>
							);
						})
					)}
				</div>

				{/* Desktop Table (>= md) */}
				<div className="hidden overflow-x-auto md:block">
					<table className="w-full border-collapse text-left text-sm">
						<thead>
							<tr className="border-b border-border text-xs font-medium text-muted-foreground">
								<th className="py-2.5 pr-4 font-medium">Campaign</th>
								<th className="hidden py-2.5 pr-4 font-medium md:table-cell">
									Kategori
								</th>
								<th className="py-2.5 pr-4 font-medium">Progres Dana</th>
								<th className="hidden py-2.5 pr-4 font-medium sm:table-cell">
									Status
								</th>
								<th className="py-2.5 text-right font-medium">Aksi</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-border">
							{filtered.length === 0 ? (
								<tr>
									<td
										colSpan={5}
										className="py-10 text-center text-sm text-muted-foreground"
									>
										Tidak ada campaign yang cocok dengan filter saat ini.
									</td>
								</tr>
							) : (
								filtered.map((item) => {
									const pct = Math.min(
										100,
										Math.round((item.collected / item.target) * 100),
									);
									const meta = STATUS_META[item.status];
									return (
										<tr
											key={item.id}
											className="transition-colors hover:bg-(--overlay-lighter)"
										>
											<td className="py-3 pr-4 align-top">
												<div className="flex flex-col gap-0.5">
													<button
														type="button"
														onClick={() => setSelected(item)}
														className="cursor-pointer text-left font-medium text-title-foreground transition-colors hover:text-primary"
													>
														{item.title}
													</button>
													<div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
														<span className="font-mono">{item.id}</span>
														<span>·</span>
														<span>{item.campaigner.name}</span>
														{item.campaigner.verified && (
															<span
																title="Terverifikasi KYC/KYB"
																className="iconify ph--seal-check-fill size-3.5 text-primary"
															/>
														)}
														<span>·</span>
														<span>{item.campaigner.type}</span>
													</div>
												</div>
											</td>

											<td className="hidden py-3 pr-4 align-top text-muted-foreground md:table-cell">
												{item.category}
											</td>

											<td className="min-w-60 py-3 pr-4 align-top">
												<div className="flex flex-col gap-1.5">
													<Meter
														aria-label={`${item.title} progress`}
														value={pct}
														showValue={false}
														variant={meterVariant(pct)}
													/>
													<div className="flex items-center justify-between gap-3 text-xs tabular-nums">
														<span className="whitespace-nowrap font-medium text-foreground">
															{currencyFormat.format(item.collected)}
														</span>
														<span className="whitespace-nowrap text-muted-foreground">
															{pct}% · {numberFormat.format(item.donors)}{" "}
															donatur
														</span>
													</div>
												</div>
											</td>

											<td className="hidden py-3 pr-4 align-top sm:table-cell">
												<Badge variant={meta.variant} radius="full">
													{meta.label}
												</Badge>
											</td>

											<td className="py-3 text-right align-top">
												<div className="inline-flex items-center gap-1">
													<Button
														variant="outline"
														size="xs"
														onPress={() => setSelected(item)}
													>
														Detail
													</Button>
													{isAdmin && (
														<Menu>
															<Button
																variant="ghost"
																size="icon-xs"
																aria-label={`Moderasi ${item.title}`}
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
																	textValue="Approve & Publish"
																	onAction={() => updateStatus(item.id, "live")}
																>
																	<MenuLabel>Approve &amp; Publish</MenuLabel>
																</MenuItem>
																<MenuItem
																	textValue="Jadwalkan"
																	onAction={() =>
																		updateStatus(item.id, "scheduled")
																	}
																>
																	<MenuLabel>Jadwalkan Tayang</MenuLabel>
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
																	textValue="Jeda Campaign"
																	onAction={() =>
																		updateStatus(item.id, "paused")
																	}
																>
																	<MenuLabel>Jeda (Pause)</MenuLabel>
																</MenuItem>
																<MenuItem
																	variant="destructive"
																	textValue="Tutup Campaign"
																	onAction={() =>
																		updateStatus(item.id, "closed")
																	}
																>
																	<MenuLabel>Tutup Campaign</MenuLabel>
																</MenuItem>
															</MenuContent>
														</Menu>
													)}
												</div>
											</td>
										</tr>
									);
								})
							)}
						</tbody>
					</table>
				</div>
			</Card>

			{/* Detail & Moderasi Preview Modal */}
			{selected && (
				<div
					role="dialog"
					aria-modal="true"
					aria-label={`Detail ${selected.title}`}
					className="fixed inset-0 z-50 flex items-center justify-center bg-(--backdrop) p-4"
				>
					<Card className="flex max-h-[85dvh] w-full max-w-xl flex-col gap-4 overflow-y-auto p-5">
						<div className="flex items-start justify-between gap-3">
							<div className="flex flex-col gap-1">
								<div className="flex items-center gap-2">
									<span className="font-mono text-xs text-muted-foreground">
										{selected.id}
									</span>
									<Badge
										variant={STATUS_META[selected.status].variant}
										radius="full"
									>
										{STATUS_META[selected.status].label}
									</Badge>
								</div>
								<h3 className="text-base font-semibold text-title-foreground">
									{selected.title}
								</h3>
								<p className="text-xs text-muted-foreground">
									{selected.campaigner.name} ({selected.campaigner.type}) ·{" "}
									{selected.location} · {selected.beneficiaries} penerima
									manfaat
								</p>
							</div>
							<Button
								variant="ghost"
								size="icon-xs"
								aria-label="Tutup detail"
								onPress={() => setSelected(null)}
							>
								<span aria-hidden="true" className="iconify ph--x size-4" />
							</Button>
						</div>

						{selected.notes && (
							<div className="rounded-lg border border-border bg-(--section-bg) px-3 py-2 text-xs text-muted-foreground">
								<strong className="font-medium text-foreground">
									Catatan Moderasi:{" "}
								</strong>
								{selected.notes}
							</div>
						)}

						<div className="flex flex-col gap-2">
							<h4 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
								Rencana Penggunaan Dana (RAB)
							</h4>
							<ul className="divide-y divide-border rounded-lg border border-border">
								{selected.rab.map((r) => (
									<li
										key={r.component}
										className="flex items-center justify-between gap-3 px-3 py-2 text-sm"
									>
										<span className="text-foreground">{r.component}</span>
										<span className="shrink-0 font-medium text-title-foreground tabular-nums">
											{currencyFormat.format(r.amount)}
										</span>
									</li>
								))}
							</ul>
						</div>

						<div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
							<span className="text-xs text-muted-foreground">
								Diajukan: {selected.submittedAt} · Sisa {selected.daysLeft} hari
							</span>
							{isAdmin && (
								<div className="flex flex-wrap items-center gap-2">
									<Button
										variant="outline"
										size="sm"
										onPress={() =>
											updateStatus(selected.id, "revision_required")
										}
									>
										Minta Revisi
									</Button>
									<Button
										size="sm"
										onPress={() => updateStatus(selected.id, "live")}
									>
										Approve &amp; Publish
									</Button>
								</div>
							)}
						</div>
					</Card>
				</div>
			)}
		</div>
	);
}
