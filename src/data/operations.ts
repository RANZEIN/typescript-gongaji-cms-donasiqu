import type { BadgeProps } from "#/components/jk/badge";
import type { Kpi } from "./analytics";

// --------------------------------------------------------- Donasi & Transaksi

export type DonationStatus = "paid" | "pending" | "expired" | "refunded";

export type DonationItem = {
	id: string;
	donorName: string;
	isGuest: boolean;
	isAnonymous: boolean;
	campaignTitle: string;
	amount: number;
	method: "QRIS" | "VA BSI" | "VA BCA" | "GoPay" | "ShopeePay";
	status: DonationStatus;
	prayer?: string;
	createdAt: string;
};

export const DONATION_STATUS_META: Record<
	DonationStatus,
	{ label: string; variant: BadgeProps["variant"] }
> = {
	paid: { label: "Paid", variant: "success" },
	pending: { label: "Pending", variant: "warning" },
	expired: { label: "Expired", variant: "secondary" },
	refunded: { label: "Refunded", variant: "destructive" },
};

export const donationKpis: Kpi[] = [
	{
		label: "Transaksi sukses",
		value: "12.480",
		change: "+14.2%",
		positive: true,
		hint: "Payment success rate 94.1%",
		tone: "bg-chart-3",
		ticks: [
			[30, "bg-chart-3"],
			[16, "bg-chart-3/85"],
		],
	},
	{
		label: "Rata-rata donasi",
		value: "Rp 85 rb",
		change: "+6.4%",
		positive: true,
		hint: "Average donation value",
		tone: "bg-chart-1",
		ticks: [[22, "bg-chart-1"]],
	},
	{
		label: "Porsi guest checkout",
		value: "64.8%",
		change: "+2.1 pts",
		positive: true,
		hint: "Donatur tanpa login akun",
		tone: "bg-chart-2",
		ticks: [[26, "bg-chart-2"]],
	},
	{
		label: "Perlu rekonsiliasi",
		value: "5",
		change: "−2",
		positive: true,
		hint: "Callback tertunda / pending",
		tone: "bg-chart-5",
		ticks: [[10, "bg-chart-5"]],
	},
];

export const initialDonations: DonationItem[] = [
	{
		id: "TRX-90841",
		donorName: "Hamba Allah",
		isGuest: true,
		isAnonymous: true,
		campaignTitle: "Beasiswa Hafizh Nusantara Angkatan IV",
		amount: 250_000,
		method: "QRIS",
		status: "paid",
		prayer: "Semoga menjadi amal jariyah dan lahir para penghafal Qur'an.",
		createdAt: "22 Des 2026 · 13:15",
	},
	{
		id: "TRX-90840",
		donorName: "Rizky Pratama",
		isGuest: false,
		isAnonymous: false,
		campaignTitle: "Bantuan Kemanusiaan & Pangan Darurat Palestina",
		amount: 500_000,
		method: "VA BSI",
		status: "paid",
		prayer: "Semoga saudara kita di Palestina selalu diberi kekuatan.",
		createdAt: "22 Des 2026 · 12:48",
	},
	{
		id: "TRX-90839",
		donorName: "Siti Aminah",
		isGuest: true,
		isAnonymous: false,
		campaignTitle: "Wakaf Mushaf Al-Qur'an untuk Pelosok Timur",
		amount: 100_000,
		method: "GoPay",
		status: "pending",
		createdAt: "22 Des 2026 · 12:30",
	},
	{
		id: "TRX-90838",
		donorName: "Fajar Nugroho",
		isGuest: false,
		isAnonymous: false,
		campaignTitle: "Sedekah Subuh Kelas Tahsin Ibu-Ibu",
		amount: 150_000,
		method: "VA BCA",
		status: "expired",
		createdAt: "22 Des 2026 · 10:12",
	},
	{
		id: "TRX-90837",
		donorName: "Dewi Lestari",
		isGuest: true,
		isAnonymous: false,
		campaignTitle: "Renovasi Atap Rumah Tahfidz Al-Ikhlas",
		amount: 300_000,
		method: "ShopeePay",
		status: "refunded",
		prayer: "Salah nominal transfer, pengajuan refund disetujui.",
		createdAt: "21 Des 2026 · 19:05",
	},
];

// ------------------------------------------------------------- Pencairan Dana

export type DisbursementStatus =
	| "submitted"
	| "under_review"
	| "processing"
	| "disbursed"
	| "revision_required"
	| "rejected";

export type DisbursementItem = {
	id: string;
	campaignTitle: string;
	campaigner: string;
	stage: string;
	amount: number;
	bankInfo: string;
	checkerNote?: string;
	status: DisbursementStatus;
	requestedAt: string;
};

export const DISBURSEMENT_STATUS_META: Record<
	DisbursementStatus,
	{ label: string; variant: BadgeProps["variant"] }
> = {
	submitted: { label: "Submitted", variant: "warning" },
	under_review: { label: "Under Review", variant: "info" },
	processing: { label: "Processing", variant: "info" },
	disbursed: { label: "Disbursed", variant: "success" },
	revision_required: { label: "Revision Required", variant: "destructive" },
	rejected: { label: "Rejected", variant: "destructive" },
};

export const disbursementKpis: Kpi[] = [
	{
		label: "Menunggu approval",
		value: "4",
		change: "+1 baru",
		positive: true,
		hint: "Antrean maker-checker Finance",
		tone: "bg-chart-1",
		ticks: [[20, "bg-chart-1"]],
	},
	{
		label: "Dana dicairkan",
		value: "Rp 298 jt",
		change: "+22.0%",
		positive: true,
		hint: "Total disalurkan bulan ini",
		tone: "bg-chart-3",
		ticks: [
			[28, "bg-chart-3"],
			[14, "bg-chart-3/85"],
		],
	},
	{
		label: "Sedang diproses",
		value: "2",
		change: "SLA < 24j",
		positive: true,
		hint: "Antrean transfer bank",
		tone: "bg-chart-2",
		ticks: [[16, "bg-chart-2"]],
	},
	{
		label: "Ditolak / revisi",
		value: "1",
		change: "−2",
		positive: true,
		hint: "RAB / bukti tahap sebelumnya",
		tone: "bg-chart-5",
		ticks: [[8, "bg-chart-5"]],
	},
];

export const initialDisbursements: DisbursementItem[] = [
	{
		id: "DSB-4021",
		campaignTitle: "Beasiswa Hafizh Nusantara Angkatan IV",
		campaigner: "Yayasan Qubba Tahfidz",
		stage: "Tahap 2 · Beasiswa & Asrama",
		amount: 45_000_000,
		bankInfo: "BSI · 7001122334 (Yayasan Qubba Tahfidz)",
		checkerNote: "Lolos pemeriksaan tahap 1 oleh Verifier.",
		status: "under_review",
		requestedAt: "22 Des 2026",
	},
	{
		id: "DSB-4020",
		campaignTitle: "Wakaf Mushaf Al-Qur'an untuk Pelosok Timur",
		campaigner: "Komunitas Cahaya Mengaji",
		stage: "Tahap 1 · Pengadaan 1.000 Mushaf",
		amount: 75_000_000,
		bankInfo: "BSI · 7188002211 (Komunitas Cahaya Mengaji)",
		status: "submitted",
		requestedAt: "21 Des 2026",
	},
	{
		id: "DSB-4019",
		campaignTitle: "Bantuan Kemanusiaan & Pangan Darurat Palestina",
		campaigner: "QuPeduli Indonesia",
		stage: "Tahap 3 · Logistik Pangan",
		amount: 80_000_000,
		bankInfo: "Mandiri · 1300011223344 (QuPeduli Indonesia)",
		status: "processing",
		requestedAt: "20 Des 2026",
	},
	{
		id: "DSB-4018",
		campaignTitle: "Operasional Pengajar Qursus Online Daerah 3T",
		campaigner: "Tim Qursus Gongaji",
		stage: "Tahap 1 · Honorarium Pengajar",
		amount: 18_500_000,
		bankInfo: "BCA Syariah · 0099112233 (Tim Qursus)",
		status: "disbursed",
		requestedAt: "15 Des 2026",
	},
	{
		id: "DSB-4017",
		campaignTitle: "Beasiswa Santri Penghafal Hadits",
		campaigner: "Ma'had Ar-Rahman",
		stage: "Tahap 2 · Pengadaan Kitab",
		amount: 22_000_000,
		bankInfo: "BRI · 00290100998811 (Ma'had Ar-Rahman)",
		checkerNote: "Mohon selesaikan laporan realisasi tahap 1 terlebih dahulu.",
		status: "revision_required",
		requestedAt: "14 Des 2026",
	},
];

// --------------------------------------------------------- Laporan Penggunaan

export type ReportStatus = "submitted" | "approved" | "revision_required";

export type ReportItem = {
	id: string;
	campaignTitle: string;
	campaigner: string;
	period: string;
	plannedAmount: number;
	realizedAmount: number;
	beneficiariesReached: number;
	evidenceCount: number;
	status: ReportStatus;
	submittedAt: string;
	notes?: string;
};

export const REPORT_STATUS_META: Record<
	ReportStatus,
	{ label: string; variant: BadgeProps["variant"] }
> = {
	submitted: { label: "Menunggu Review", variant: "warning" },
	approved: { label: "Dipublikasikan", variant: "success" },
	revision_required: { label: "Perlu Revisi", variant: "destructive" },
};

export const reportKpis: Kpi[] = [
	{
		label: "Kepatuhan laporan",
		value: "91.4%",
		change: "+3.2 pts",
		positive: true,
		hint: "Campaign live lapor tepat waktu",
		tone: "bg-chart-3",
		ticks: [
			[30, "bg-chart-3"],
			[18, "bg-chart-3/85"],
		],
	},
	{
		label: "Menunggu review",
		value: "5",
		change: "+2 baru",
		positive: true,
		hint: "Siap verifikasi bukti & RAB",
		tone: "bg-chart-1",
		ticks: [[20, "bg-chart-1"]],
	},
	{
		label: "Penerima manfaat",
		value: "4.180",
		change: "+640",
		positive: true,
		hint: "Tercatat dari laporan approved",
		tone: "bg-chart-4",
		ticks: [[24, "bg-chart-4"]],
	},
	{
		label: "Selisih anggaran",
		value: "1.4%",
		change: "−0.5 pts",
		positive: true,
		hint: "Dalam batas toleransi audit",
		tone: "bg-chart-2",
		ticks: [[12, "bg-chart-2"]],
	},
];

export const initialReports: ReportItem[] = [
	{
		id: "RPT-3014",
		campaignTitle: "Beasiswa Hafizh Nusantara Angkatan IV",
		campaigner: "Yayasan Qubba Tahfidz",
		period: "Realisasi Tahap 1 · Nov–Des 2026",
		plannedAmount: 40_000_000,
		realizedAmount: 39_600_000,
		beneficiariesReached: 40,
		evidenceCount: 12,
		status: "approved",
		submittedAt: "18 Des 2026",
	},
	{
		id: "RPT-3013",
		campaignTitle: "Wakaf Mushaf Al-Qur'an untuk Pelosok Timur",
		campaigner: "Komunitas Cahaya Mengaji",
		period: "Distribusi Kloter 1 · Des 2026",
		plannedAmount: 50_000_000,
		realizedAmount: 50_000_000,
		beneficiariesReached: 650,
		evidenceCount: 18,
		status: "submitted",
		submittedAt: "21 Des 2026",
	},
	{
		id: "RPT-3012",
		campaignTitle: "Beasiswa Santri Penghafal Hadits",
		campaigner: "Ma'had Ar-Rahman",
		period: "Realisasi Tahap 1 · Nov 2026",
		plannedAmount: 25_000_000,
		realizedAmount: 21_500_000,
		beneficiariesReached: 25,
		evidenceCount: 4,
		status: "revision_required",
		submittedAt: "16 Des 2026",
		notes: "Selisih Rp 3,5 jt belum disertai kwitansi pembelian kitab.",
	},
	{
		id: "RPT-3011",
		campaignTitle: "Bantuan Kemanusiaan & Pangan Darurat Palestina",
		campaigner: "QuPeduli Indonesia",
		period: "Penyaluran Tahap 2 · Des 2026",
		plannedAmount: 95_000_000,
		realizedAmount: 94_800_000,
		beneficiariesReached: 1450,
		evidenceCount: 24,
		status: "approved",
		submittedAt: "19 Des 2026",
	},
];

