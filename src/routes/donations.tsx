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
	DONATION_STATUS_META,
	type DonationItem,
	type DonationStatus,
	donationKpis,
	initialDonations,
} from "#/data/operations";
import { useAuth } from "#/hooks/use-auth";

export const Route = createFileRoute("/donations")({
	component: DonationsPage,
});

const statusFilters = [
	{ id: "all", label: "Semua status" },
	{ id: "paid", label: "Paid" },
	{ id: "pending", label: "Pending" },
	{ id: "expired", label: "Expired" },
	{ id: "refunded", label: "Refunded" },
];

const typeFilters = [
	{ id: "all", label: "Semua donatur" },
	{ id: "guest", label: "Guest Checkout" },
	{ id: "login", label: "Donatur Login" },
];

function DonationsPage() {
	const { user } = useAuth();
	const isAdmin = user?.role !== "mitra";
	const [items, setItems] = useState<DonationItem[]>(initialDonations);
	const [search, setSearch] = useState("");
	const [statusFilter, setStatusFilter] = useState("all");
	const [typeFilter, setTypeFilter] = useState("all");

	const filtered = useMemo(() => {
		const q = search.trim().toLowerCase();
		return items.filter((d) => {
			if (statusFilter !== "all" && d.status !== statusFilter) return false;
			if (typeFilter === "guest" && !d.isGuest) return false;
			if (typeFilter === "login" && d.isGuest) return false;
			if (
				q &&
				!d.donorName.toLowerCase().includes(q) &&
				!d.campaignTitle.toLowerCase().includes(q) &&
				!d.id.toLowerCase().includes(q)
			) {
				return false;
			}
			return true;
		});
	}, [items, search, statusFilter, typeFilter]);

	function updateStatus(id: string, status: DonationStatus) {
		setItems((prev) => prev.map((d) => (d.id === id ? { ...d, status } : d)));
	}

	return (
		<div className="mx-auto flex w-full max-w-7xl min-w-0 flex-col gap-4">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
				<div className="flex flex-col gap-1">
					<h1 className="text-base font-medium tracking-tight text-title-foreground">
						{isAdmin ? "Donasi & Transaksi" : "Donasi Masuk"}
					</h1>
					<p className="text-sm text-muted-foreground">
						{isAdmin
							? "Monitoring transaksi payment gateway, callback status, doa publik, dan rekonsiliasi."
							: "Pantau donasi masuk ke campaign Anda beserta doa dan status pembayaran."}
					</p>
				</div>
				<Button variant="outline" size="sm" className="self-start sm:self-auto">
					<span
						aria-hidden="true"
						className="iconify ph--download-simple size-4"
					/>
					Export CSV
				</Button>
			</div>

			<section
				aria-label="Ringkasan donasi"
				className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4"
			>
				{donationKpis.map((kpi) => (
					<KpiCard key={kpi.label} kpi={kpi} />
				))}
			</section>

			<Card className="flex min-w-0 flex-col gap-4">
				<div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
					<div className="shrink-0">
						<h2 className="text-base font-medium tracking-tight text-title-foreground">
							Riwayat Transaksi Donasi
						</h2>
						<p className="text-sm text-muted-foreground">
							Menampilkan {filtered.length} dari {items.length} transaksi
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
									placeholder="Cari donatur, campaign, ID…"
									aria-label="Cari transaksi"
									className="ps-8"
								/>
							</InputGroup>
						</div>

						<Select
							aria-label="Filter status transaksi"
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
							aria-label="Filter tipe donatur"
							selectedKey={typeFilter}
							onSelectionChange={(k) => setTypeFilter(String(k))}
							className="min-w-0 flex-1 sm:w-44 sm:flex-none"
						>
							<SelectTrigger size="sm" />
							<SelectContent items={typeFilters}>
								{(item) => <SelectItem id={item.id}>{item.label}</SelectItem>}
							</SelectContent>
						</Select>
					</div>
				</div>

				{/* Mobile Card List (< md) */}
				<div className="divide-y divide-border md:hidden">
					{filtered.map((item) => {
						const meta = DONATION_STATUS_META[item.status];
						return (
							<div key={item.id} className="flex flex-col gap-2 py-3.5">
								<div className="flex items-center justify-between gap-2">
									<div className="flex items-center gap-1.5 text-xs text-muted-foreground">
										<span className="font-mono">{item.id}</span>
										<span>·</span>
										<span>{item.method}</span>
										<span>·</span>
										<span>{item.isGuest ? "Guest" : "Login"}</span>
									</div>
									<Badge variant={meta.variant} radius="full">
										{meta.label}
									</Badge>
								</div>

								<div className="flex items-baseline justify-between gap-2">
									<span className="text-sm font-medium text-title-foreground">
										{item.isAnonymous ? "Hamba Allah (Anonim)" : item.donorName}
									</span>
									<span className="whitespace-nowrap text-sm font-semibold text-foreground tabular-nums">
										{currencyFormat.format(item.amount)}
									</span>
								</div>

								<p className="text-xs text-muted-foreground">
									{item.campaignTitle}
								</p>
								{item.prayer && (
									<p className="rounded-lg bg-(--section-bg) px-2.5 py-1.5 text-xs italic text-muted-foreground">
										“{item.prayer}”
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
								<th className="py-2.5 pr-4 font-medium">Donatur &amp; Doa</th>
								<th className="py-2.5 pr-4 font-medium">Campaign</th>
								<th className="py-2.5 pr-4 font-medium">Nominal</th>
								<th className="py-2.5 pr-4 font-medium">Metode</th>
								<th className="py-2.5 pr-4 font-medium">Status</th>
								{isAdmin && (
									<th className="py-2.5 text-right font-medium">Aksi</th>
								)}
							</tr>
						</thead>
						<tbody className="divide-y divide-border">
							{filtered.map((item) => {
								const meta = DONATION_STATUS_META[item.status];
								return (
									<tr
										key={item.id}
										className="transition-colors hover:bg-(--overlay-lighter)"
									>
										<td className="py-3 pr-4 align-top">
											<div className="flex flex-col gap-0.5">
												<span className="font-medium text-title-foreground">
													{item.isAnonymous
														? "Hamba Allah (Anonim)"
														: item.donorName}
												</span>
												<span className="text-xs text-muted-foreground">
													<span className="font-mono">{item.id}</span> ·{" "}
													{item.isGuest ? "Guest" : "Login"} · {item.createdAt}
												</span>
												{item.prayer && (
													<span className="mt-0.5 text-xs italic text-muted-foreground">
														“{item.prayer}”
													</span>
												)}
											</div>
										</td>
										<td className="py-3 pr-4 align-top text-muted-foreground">
											{item.campaignTitle}
										</td>
										<td className="whitespace-nowrap py-3 pr-4 align-top font-medium text-foreground tabular-nums">
											{currencyFormat.format(item.amount)}
										</td>
										<td className="whitespace-nowrap py-3 pr-4 align-top text-xs text-muted-foreground">
											{item.method}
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
															textValue="Rekonsiliasi Paid"
															onAction={() => updateStatus(item.id, "paid")}
														>
															<MenuLabel>Tandai Paid (Rekonsiliasi)</MenuLabel>
														</MenuItem>
														<MenuSeparator />
														<MenuItem
															variant="destructive"
															textValue="Refund"
															onAction={() => updateStatus(item.id, "refunded")}
														>
															<MenuLabel>Proses Refund</MenuLabel>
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

