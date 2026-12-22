import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "#/components/jk/button";
import { Card } from "#/components/jk/card";
import { Input, Label } from "#/components/jk/input";
import { Switch } from "#/components/jk/switch";
import { useAuth } from "#/hooks/use-auth";
import { type FontSizeMode, useFontSize } from "#/hooks/use-font-size";
import { type ThemeMode, useTheme } from "#/hooks/use-theme";

export const Route = createFileRoute("/settings")({
	component: SettingsPage,
});

const themeOptions: { id: ThemeMode; label: string; icon: string }[] = [
	{ id: "light", label: "Light", icon: "ph--sun" },
	{ id: "dark", label: "Dark", icon: "ph--moon" },
	{ id: "system", label: "System", icon: "ph--desktop" },
];

const fontOptions: {
	id: FontSizeMode;
	label: string;
	hint: string;
}[] = [
	{ id: "sm", label: "Small", hint: "14px · Padat" },
	{ id: "md", label: "Default", hint: "16px · Standar" },
	{ id: "lg", label: "Large", hint: "18px · Nyaman baca" },
];

function SettingsPage() {
	const { user } = useAuth();
	const isAdmin = user?.role !== "mitra";
	const { mode, setMode } = useTheme();
	const { fontSize, setFontSize } = useFontSize();

	const [notifyCampaign, setNotifyCampaign] = useState(true);
	const [notifyKyc, setNotifyKyc] = useState(true);
	const [notifyDisbursement, setNotifyDisbursement] = useState(true);
	const [notifyReport, setNotifyReport] = useState(false);

	const [platformFee, setPlatformFee] = useState("5");
	const [minDonation, setMinDonation] = useState("10000");
	const [slaHours, setSlaHours] = useState("24");
	const [guestCheckout, setGuestCheckout] = useState(true);
	const [makerChecker, setMakerChecker] = useState(true);
	const [saved, setSaved] = useState(false);

	function handleSaveConfig(e: React.FormEvent) {
		e.preventDefault();
		setSaved(true);
		setTimeout(() => setSaved(false), 2000);
	}

	return (
		<div className="mx-auto flex w-full max-w-7xl min-w-0 flex-col gap-4">
			{/* Page Header */}
			<div className="flex flex-col gap-1">
				<h1 className="text-base font-medium tracking-tight text-title-foreground">
					Pengaturan
				</h1>
				<p className="text-sm text-muted-foreground">
					Preferensi tampilan, notifikasi operasional, dan konfigurasi platform
					DonasiQu.
				</p>
			</div>

			{/* Appearance & Font Size */}
			<Card className="flex min-w-0 flex-col gap-5 p-5">
				<div>
					<h2 className="text-base font-medium tracking-tight text-title-foreground">
						Tampilan &amp; Aksesibilitas
					</h2>
					<p className="text-sm text-muted-foreground">
						Sesuaikan tema warna dan ukuran teks CMS sesuai kenyamanan Anda.
					</p>
				</div>

				<div className="grid gap-5 lg:grid-cols-2">
					<div className="flex flex-col gap-2">
						<span className="text-xs font-medium text-muted-foreground">
							Tema Warna (Appearance)
						</span>
						<div className="grid grid-cols-3 gap-2">
							{themeOptions.map((opt) => (
								<button
									key={opt.id}
									type="button"
									onClick={() => setMode(opt.id)}
									className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors ${
										mode === opt.id
											? "border-primary bg-primary/10 text-primary"
											: "border-border bg-(--section-bg) text-foreground hover:border-(--border-strong)"
									}`}
								>
									<span
										aria-hidden="true"
										className={`iconify size-4 ${opt.icon}`}
									/>
									<span>{opt.label}</span>
								</button>
							))}
						</div>
					</div>

					<div className="flex flex-col gap-2">
						<span className="text-xs font-medium text-muted-foreground">
							Ukuran Teks (Font Size)
						</span>
						<div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
							{fontOptions.map((opt) => (
								<button
									key={opt.id}
									type="button"
									onClick={() => setFontSize(opt.id)}
									className={`flex cursor-pointer flex-col items-start gap-0.5 rounded-xl border px-3 py-2 text-left transition-colors ${
										fontSize === opt.id
											? "border-primary bg-primary/10"
											: "border-border bg-(--section-bg) hover:border-(--border-strong)"
									}`}
								>
									<span
										className={`text-sm font-medium ${
											fontSize === opt.id ? "text-primary" : "text-foreground"
										}`}
									>
										{opt.label}
									</span>
									<span className="text-xs text-muted-foreground">
										{opt.hint}
									</span>
								</button>
							))}
						</div>
					</div>
				</div>
			</Card>

			{/* Notifications */}
			<Card className="flex min-w-0 flex-col gap-4 p-5">
				<div>
					<h2 className="text-base font-medium tracking-tight text-title-foreground">
						Notifikasi &amp; Peringatan
					</h2>
					<p className="text-sm text-muted-foreground">
						Pilih event penting yang dikirimkan ke notifikasi in-app dan email.
					</p>
				</div>

				<div className="divide-y divide-border">
					<div className="py-3 first:pt-0">
						<Switch
							size="sm"
							isSelected={notifyCampaign}
							onChange={setNotifyCampaign}
							description="Notifikasi saat ada pengajuan campaign baru atau pembaruan status moderasi."
						>
							Aktivitas &amp; Moderasi Campaign
						</Switch>
					</div>
					<div className="py-3">
						<Switch
							size="sm"
							isSelected={notifyKyc}
							onChange={setNotifyKyc}
							description="Peringatan saat mitra mengunggah dokumen KYC/KYB atau mengirim revisi."
						>
							Verifikasi KYC / KYB Mitra
						</Switch>
					</div>
					<div className="py-3">
						<Switch
							size="sm"
							isSelected={notifyDisbursement}
							onChange={setNotifyDisbursement}
							description="Update status permohonan pencairan dana dan konfirmasi transfer."
						>
							Permohonan Pencairan Dana
						</Switch>
					</div>
					<div className="pt-3">
						<Switch
							size="sm"
							isSelected={notifyReport}
							onChange={setNotifyReport}
							description="Pengingat laporan penggunaan dana bulanan dan tiket komplain donatur."
						>
							Laporan Realisasi &amp; Komplain
						</Switch>
					</div>
				</div>
			</Card>

			{/* Platform Configuration (Super Admin Only — PRD Section 8) */}
			{isAdmin && (
				<Card className="flex min-w-0 flex-col gap-4 p-5">
					<div>
						<h2 className="text-base font-medium tracking-tight text-title-foreground">
							Konfigurasi Platform (Super Admin)
						</h2>
						<p className="text-sm text-muted-foreground">
							Parameter biaya operasional, batas SLA verifikasi, dan aturan alur
							donasi &amp; pencairan sesuai PRD.
						</p>
					</div>

					<form onSubmit={handleSaveConfig} className="flex flex-col gap-4">
						<div className="grid gap-4 sm:grid-cols-3">
							<div className="flex flex-col gap-1.5">
								<Label htmlFor="cfg-fee">Biaya Operasional (%)</Label>
								<Input
									id="cfg-fee"
									type="number"
									value={platformFee}
									onChange={(e) => setPlatformFee(e.target.value)}
								/>
							</div>
							<div className="flex flex-col gap-1.5">
								<Label htmlFor="cfg-min">Minimal Donasi (Rp)</Label>
								<Input
									id="cfg-min"
									type="number"
									value={minDonation}
									onChange={(e) => setMinDonation(e.target.value)}
								/>
							</div>
							<div className="flex flex-col gap-1.5">
								<Label htmlFor="cfg-sla">SLA Review Maksimal (Jam)</Label>
								<Input
									id="cfg-sla"
									type="number"
									value={slaHours}
									onChange={(e) => setSlaHours(e.target.value)}
								/>
							</div>
						</div>

						<div className="divide-y divide-border rounded-xl border border-border px-4">
							<div className="py-3">
								<Switch
									size="sm"
									isSelected={guestCheckout}
									onChange={setGuestCheckout}
									description="Donatur dapat menyelesaikan donasi tanpa wajib login akun terlebih dahulu."
								>
									Guest-First Checkout
								</Switch>
							</div>
							<div className="py-3">
								<Switch
									size="sm"
									isSelected={makerChecker}
									onChange={setMakerChecker}
									description="Pencairan dana wajib diverifikasi 2 petugas berbeda (pemeriksa & pemberi persetujuan final)."
								>
									Approval Maker-Checker Pencairan
								</Switch>
							</div>
						</div>

						<div className="flex flex-wrap items-center justify-end gap-2 border-t border-border pt-3">
							{saved && (
								<span className="text-xs font-medium text-success-text">
									Konfigurasi platform disimpan
								</span>
							)}
							<Button type="submit" size="sm">
								Simpan Konfigurasi
							</Button>
						</div>
					</form>
				</Card>
			)}
		</div>
	);
}
