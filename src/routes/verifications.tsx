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
import {
	VERIFICATION_STATUS_META,
	type VerificationDocument,
	type VerificationItem,
	type VerificationStatus,
	initialVerifications,
	verificationKpis,
} from "#/data/verifications";
import { useAuth } from "#/hooks/use-auth";

export const Route = createFileRoute("/verifications")({
	component: VerificationsPage,
});

const statusFilters = [
	{ id: "all", label: "Semua status" },
	{ id: "submitted", label: "Submitted" },
	{ id: "under_review", label: "Under Review" },
	{ id: "revision_required", label: "Revision Required" },
	{ id: "approved", label: "Approved" },
	{ id: "rejected", label: "Rejected" },
	{ id: "suspended", label: "Suspended" },
];

const typeFilters = [
	{ id: "all", label: "Semua tipe" },
	{ id: "Perorangan", label: "Perorangan (KYC)" },
	{ id: "Institusi", label: "Institusi (KYB)" },
];

const DOC_BADGE: Record<
	VerificationDocument["status"],
	{ label: string; variant: "success" | "warning" | "destructive" }
> = {
	valid: { label: "Valid", variant: "success" },
	pending: { label: "Menunggu Review", variant: "warning" },
	invalid: { label: "Perlu Perbaikan", variant: "destructive" },
};

function VerificationsPage() {
	const { user } = useAuth();
	const isAdmin = user?.role !== "mitra";
	const [items, setItems] = useState<VerificationItem[]>(initialVerifications);
	const [search, setSearch] = useState("");
	const [statusFilter, setStatusFilter] = useState("all");
	const [typeFilter, setTypeFilter] = useState("all");
	const [selected, setSelected] = useState<VerificationItem | null>(null);
	const [noteDraft, setNoteDraft] = useState("");

	const filtered = useMemo(() => {
		const q = search.trim().toLowerCase();
		const scoped = isAdmin
			? items
			: items.filter((item) => item.id === "KYC-2045");
		return scoped.filter((item) => {
			if (statusFilter !== "all" && item.status !== statusFilter) return false;
			if (typeFilter !== "all" && item.type !== typeFilter) return false;
			if (
				q &&
				!item.legalName.toLowerCase().includes(q) &&
				!item.picName.toLowerCase().includes(q) &&
				!item.id.toLowerCase().includes(q)
			) {
				return false;
			}
			return true;
		});
	}, [items, search, statusFilter, typeFilter, isAdmin]);

	function openDetail(item: VerificationItem) {
		setSelected(item);
		setNoteDraft(item.notes ?? "");
	}

	function updateStatus(
		id: string,
		nextStatus: VerificationStatus,
		customNote?: string,
	) {
		setItems((prev) =>
			prev.map((item) =>
				item.id === id
					? {
							...item,
							status: nextStatus,
							notes: customNote !== undefined ? customNote : item.notes,
						}
					: item,
			),
		);
		setSelected((prev) =>
			prev && prev.id === id
				? {
						...prev,
						status: nextStatus,
						notes: customNote !== undefined ? customNote : prev.notes,
					}
				: prev,
		);
	}

	return (
		<div className="mx-auto flex w-full max-w-7xl min-w-0 flex-col gap-4">
			{/* Page Header */}
			<div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
				<div className="flex flex-col gap-1">
					<h1 className="text-base font-medium tracking-tight text-title-foreground">
						{isAdmin
							? "Verifikasi Campaigner (KYC / KYB)"
							: "Profil & Verifikasi Mitra"}
					</h1>
					<p className="text-sm text-muted-foreground">
						{isAdmin
							? "Pemeriksaan legalitas, identitas penanggung jawab, dan rekening pencairan mitra sebelum pengajuan campaign."
							: "Status verifikasi KYC/KYB lembaga Anda beserta kelengkapan dokumen dan rekening pencairan terdaftar."}
					</p>
				</div>

				<div className="flex flex-wrap items-center gap-2">
					<Button variant="outline" size="sm">
						<span
							aria-hidden="true"
							className="iconify ph--download-simple size-4"
						/>
						Export Antrean
					</Button>
				</div>
			</div>

			{/* 4 KPI Cards */}
			<section
				aria-label="Ringkasan verifikasi"
				className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4"
			>
				{verificationKpis.map((kpi) => (
					<KpiCard key={kpi.label} kpi={kpi} />
				))}
			</section>

			{/* Main Verification Queue Card */}
			<Card className="flex min-w-0 flex-col gap-4">
				<div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
					<div className="shrink-0">
						<h2 className="text-base font-medium tracking-tight text-title-foreground">
							Antrean Review KYC &amp; KYB
						</h2>
						<p className="text-sm text-muted-foreground">
							Menampilkan {filtered.length} dari {items.length} pengajuan mitra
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
									placeholder="Cari nama legal, PIC, ID…"
									aria-label="Cari verifikasi"
									className="ps-8"
								/>
							</InputGroup>
						</div>

						<Select
							aria-label="Filter status verifikasi"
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
							aria-label="Filter tipe mitra"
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
					{filtered.length === 0 ? (
						<p className="py-10 text-center text-sm text-muted-foreground">
							Tidak ada data verifikasi yang cocok dengan filter saat ini.
						</p>
					) : (
						filtered.map((item) => {
							const meta = VERIFICATION_STATUS_META[item.status];
							const validDocs = item.documents.filter(
								(d) => d.status === "valid",
							).length;
							return (
								<div key={item.id} className="flex flex-col gap-2.5 py-3.5">
									<div className="flex items-center justify-between gap-2">
										<div className="flex items-center gap-1.5 text-xs text-muted-foreground">
											<span className="font-mono">{item.id}</span>
											<span>·</span>
											<span>
												{item.type === "Institusi" ? "KYB" : "KYC"} ·{" "}
												{item.type}
											</span>
										</div>
										<Badge variant={meta.variant} radius="full">
											{meta.label}
										</Badge>
									</div>

									<div className="flex flex-col gap-0.5">
										<button
											type="button"
											onClick={() => openDetail(item)}
											className="cursor-pointer text-left text-sm font-medium text-title-foreground transition-colors hover:text-primary"
										>
											{item.legalName}
										</button>
										<span className="text-xs text-muted-foreground">
											PIC: {item.picName} · {item.city}
										</span>
									</div>

									<div className="flex items-center justify-between gap-2 text-xs">
										<span className="truncate text-muted-foreground">
											{item.bankAccount.bank} · {item.bankAccount.number}
										</span>
										<span className="shrink-0 tabular-nums text-foreground">
											{validDocs}/{item.documents.length} valid
										</span>
									</div>

									<div className="flex items-center justify-between gap-2 pt-0.5">
										<span className="text-xs text-muted-foreground">
											{item.submittedAt}
										</span>
										<div className="inline-flex items-center gap-1">
											<Button
												variant="outline"
												size="xs"
												onPress={() => openDetail(item)}
											>
												{isAdmin ? "Periksa" : "Lihat Status"}
											</Button>
											{isAdmin && (
												<Menu>
													<Button
														variant="ghost"
														size="icon-xs"
														aria-label={`Aksi ${item.legalName}`}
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
															textValue="Mulai Review"
															onAction={() =>
																updateStatus(item.id, "under_review")
															}
														>
															<MenuLabel>Tandai Under Review</MenuLabel>
														</MenuItem>
														<MenuItem
															textValue="Approve"
															onAction={() => updateStatus(item.id, "approved")}
														>
															<MenuLabel>Approve KYC / KYB</MenuLabel>
														</MenuItem>
														<MenuItem
															textValue="Minta Revisi"
															onAction={() =>
																updateStatus(item.id, "revision_required")
															}
														>
															<MenuLabel>Minta Revisi Data</MenuLabel>
														</MenuItem>
														<MenuSeparator />
														<MenuItem
															variant="destructive"
															textValue="Tolak"
															onAction={() => updateStatus(item.id, "rejected")}
														>
															<MenuLabel>Tolak Pengajuan</MenuLabel>
														</MenuItem>
														<MenuItem
															variant="destructive"
															textValue="Suspend"
															onAction={() =>
																updateStatus(item.id, "suspended")
															}
														>
															<MenuLabel>Suspend Mitra</MenuLabel>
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
								<th className="py-2.5 pr-4 font-medium">
									Mitra &amp; Penanggung Jawab
								</th>
								<th className="hidden py-2.5 pr-4 font-medium md:table-cell">
									Tipe
								</th>
								<th className="hidden py-2.5 pr-4 font-medium lg:table-cell">
									Rekening Pencairan
								</th>
								<th className="py-2.5 pr-4 font-medium">Dokumen</th>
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
										colSpan={6}
										className="py-10 text-center text-sm text-muted-foreground"
									>
										Tidak ada data verifikasi yang cocok dengan filter saat ini.
									</td>
								</tr>
							) : (
								filtered.map((item) => {
									const meta = VERIFICATION_STATUS_META[item.status];
									const validDocs = item.documents.filter(
										(d) => d.status === "valid",
									).length;
									return (
										<tr
											key={item.id}
											className="transition-colors hover:bg-(--overlay-lighter)"
										>
											<td className="py-3 pr-4 align-top">
												<div className="flex flex-col gap-0.5">
													<button
														type="button"
														onClick={() => openDetail(item)}
														className="cursor-pointer text-left font-medium text-title-foreground transition-colors hover:text-primary"
													>
														{item.legalName}
													</button>
													<div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
														<span className="font-mono">{item.id}</span>
														<span>·</span>
														<span>PIC: {item.picName}</span>
														<span>·</span>
														<span>{item.city}</span>
													</div>
												</div>
											</td>

											<td className="hidden py-3 pr-4 align-top md:table-cell">
												<Badge variant="outline" radius="default">
													{item.type === "Institusi" ? "KYB" : "KYC"} ·{" "}
													{item.type}
												</Badge>
											</td>

											<td className="hidden py-3 pr-4 align-top text-xs lg:table-cell">
												<div className="flex flex-col gap-0.5">
													<span className="font-medium text-foreground">
														{item.bankAccount.bank}
													</span>
													<span className="text-muted-foreground tabular-nums">
														{item.bankAccount.number} ·{" "}
														{item.bankAccount.holder}
													</span>
												</div>
											</td>

											<td className="py-3 pr-4 align-top text-xs tabular-nums">
												<span className="font-medium text-foreground">
													{validDocs}/{item.documents.length}
												</span>{" "}
												<span className="text-muted-foreground">valid</span>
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
														onPress={() => openDetail(item)}
													>
														{isAdmin ? "Periksa" : "Lihat Status"}
													</Button>
													{isAdmin && (
														<Menu>
															<Button
																variant="ghost"
																size="icon-xs"
																aria-label={`Aksi ${item.legalName}`}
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
																	textValue="Mulai Review"
																	onAction={() =>
																		updateStatus(item.id, "under_review")
																	}
																>
																	<MenuLabel>Tandai Under Review</MenuLabel>
																</MenuItem>
																<MenuItem
																	textValue="Approve"
																	onAction={() =>
																		updateStatus(item.id, "approved")
																	}
																>
																	<MenuLabel>Approve KYC / KYB</MenuLabel>
																</MenuItem>
																<MenuItem
																	textValue="Minta Revisi"
																	onAction={() =>
																		updateStatus(item.id, "revision_required")
																	}
																>
																	<MenuLabel>Minta Revisi Data</MenuLabel>
																</MenuItem>
																<MenuSeparator />
																<MenuItem
																	variant="destructive"
																	textValue="Tolak"
																	onAction={() =>
																		updateStatus(item.id, "rejected")
																	}
																>
																	<MenuLabel>Tolak Pengajuan</MenuLabel>
																</MenuItem>
																<MenuItem
																	variant="destructive"
																	textValue="Suspend"
																	onAction={() =>
																		updateStatus(item.id, "suspended")
																	}
																>
																	<MenuLabel>Suspend Mitra</MenuLabel>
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

			{/* Detail & Review Verifikasi Modal */}
			{selected && (
				<div
					role="dialog"
					aria-modal="true"
					aria-label={`Review ${selected.legalName}`}
					className="fixed inset-0 z-50 flex items-center justify-center bg-(--backdrop) p-4"
				>
					<Card className="flex max-h-[88dvh] w-full max-w-xl flex-col gap-4 overflow-y-auto p-5">
						<div className="flex items-start justify-between gap-3">
							<div className="flex flex-col gap-1">
								<div className="flex items-center gap-2">
									<span className="font-mono text-xs text-muted-foreground">
										{selected.id}
									</span>
									<Badge
										variant={VERIFICATION_STATUS_META[selected.status].variant}
										radius="full"
									>
										{VERIFICATION_STATUS_META[selected.status].label}
									</Badge>
								</div>
								<h3 className="text-base font-semibold text-title-foreground">
									{selected.legalName}
								</h3>
								<p className="text-xs text-muted-foreground">
									{selected.type} · PIC: {selected.picName} · {selected.city}
								</p>
							</div>
							<Button
								variant="ghost"
								size="icon-xs"
								aria-label="Tutup panel review"
								onPress={() => setSelected(null)}
							>
								<span aria-hidden="true" className="iconify ph--x size-4" />
							</Button>
						</div>

						{/* Legal & Bank Summary */}
						<div className="grid gap-3 rounded-lg border border-border bg-(--section-bg) p-3 text-xs sm:grid-cols-2">
							<div className="flex flex-col gap-1">
								<span className="text-muted-foreground">Identitas Legal</span>
								<span className="font-mono font-medium text-foreground">
									{selected.identityNumber}
								</span>
								<span className="text-muted-foreground">
									{selected.email} · {selected.phone}
								</span>
							</div>
							<div className="flex flex-col gap-1">
								<span className="text-muted-foreground">
									Rekening Pencairan
								</span>
								<span className="font-medium text-foreground">
									{selected.bankAccount.bank} — {selected.bankAccount.number}
								</span>
								<span className="text-muted-foreground">
									a.n. {selected.bankAccount.holder}
								</span>
							</div>
						</div>

						{/* Checklist Dokumen */}
						<div className="flex flex-col gap-2">
							<h4 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
								Kelengkapan Dokumen
							</h4>
							<ul className="divide-y divide-border rounded-lg border border-border">
								{selected.documents.map((doc) => {
									const docMeta = DOC_BADGE[doc.status];
									return (
										<li
											key={doc.name}
											className="flex items-center justify-between gap-3 px-3 py-2 text-sm"
										>
											<span className="text-foreground">{doc.name}</span>
											<Badge variant={docMeta.variant} radius="full">
												{docMeta.label}
											</Badge>
										</li>
									);
								})}
							</ul>
						</div>

						{/* Catatan Internal / Revisi */}
						{isAdmin && (
							<div className="flex flex-col gap-1.5">
								<label
									htmlFor="verification-note"
									className="text-xs font-medium text-muted-foreground"
								>
									Catatan Verifier / Alasan Revisi
								</label>
								<textarea
									id="verification-note"
									rows={2}
									value={noteDraft}
									onChange={(e) => setNoteDraft(e.target.value)}
									placeholder="Tambahkan catatan pemeriksaan atau instruksi revisi untuk mitra…"
									className="w-full rounded-lg border border-(--field-border) bg-(--field-bg) px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
								/>
							</div>
						)}

						<div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
							<span className="text-xs text-muted-foreground">
								Dikirim: {selected.submittedAt}
							</span>
							{isAdmin && (
								<div className="flex flex-wrap items-center gap-2">
									<Button
										variant="destructive"
										size="sm"
										onPress={() =>
											updateStatus(selected.id, "rejected", noteDraft)
										}
									>
										Tolak
									</Button>
									<Button
										variant="outline"
										size="sm"
										onPress={() =>
											updateStatus(selected.id, "revision_required", noteDraft)
										}
									>
										Minta Revisi
									</Button>
									<Button
										size="sm"
										onPress={() =>
											updateStatus(selected.id, "approved", noteDraft)
										}
									>
										Approve KYC/KYB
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
