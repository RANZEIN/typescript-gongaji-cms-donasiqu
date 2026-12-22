/**
 * Data demo CMS Crowdfunding Gongaji / DonasiQu (sesuai PRD_Crowdfunding_Gongaji_v0.1).
 *
 * Seluruh angka, metrik, kategori, dan antrean verifikasi diambil dari sini
 * sehingga mudah dihubungkan ke REST API backend nantinya.
 */

// ------------------------------------------------------------------ navigation

import type { UserRole } from "#/hooks/use-auth";

export type NavItem = {
	label: string;
	mitraLabel?: string;
	icon: string;
	href: string;
	badge?: string;
	current?: boolean;
	roles?: UserRole[];
};

export type NavGroup = {
	title: string;
	roles?: UserRole[];
	items: NavItem[];
};

export const navGroups: NavGroup[] = [
	{
		title: "Crowdfunding",
		items: [
			{
				label: "Overview",
				mitraLabel: "Dashboard Mitra",
				icon: "ph--house",
				href: "/",
				current: true,
			},
			{
				label: "Campaign",
				mitraLabel: "Campaign Saya",
				icon: "ph--megaphone",
				href: "/campaigns",
				badge: "24",
			},
			{
				label: "Verifikasi KYC / KYB",
				mitraLabel: "Profil & Verifikasi",
				icon: "ph--identification-card",
				href: "/verifications",
				badge: "6",
			},
			{
				label: "Donasi & Transaksi",
				mitraLabel: "Donasi Masuk",
				icon: "ph--hand-coins",
				href: "/donations",
			},
			{
				label: "Pencairan Dana",
				icon: "ph--bank",
				href: "/disbursements",
				badge: "4",
			},
			{
				label: "Laporan Penggunaan",
				mitraLabel: "Penggunaan & Update",
				icon: "ph--file-text",
				href: "/reports",
			},
		],
	},
	{
		title: "Operasional",
		roles: ["admin"],
		items: [
			{
				label: "Komplain & Risiko",
				icon: "ph--warning-circle",
				href: "#",
				badge: "3",
			},
			{ label: "Notifikasi", icon: "ph--bell", href: "#", badge: "12" },
			{
				label: "Konten & Konfigurasi",
				icon: "ph--sliders-horizontal",
				href: "#",
			},
		],
	},
	{
		title: "Administrasi",
		roles: ["admin"],
		items: [
			{ label: "User & Peran Admin", icon: "ph--users-three", href: "#" },
			{ label: "Audit Log", icon: "ph--clock-counter-clockwise", href: "#" },
			{ label: "Pengaturan Sistem", icon: "ph--gear-six", href: "/settings" },
		],
	},
];

// ------------------------------------------------------------------------ KPI

export type Kpi = {
	label: string;
	value: string;
	change: string;
	positive: boolean;
	hint: string;
	tone: string;
	ticks: [number, string][];
};

export const KPI_TICKS = 78;

export const kpis: Kpi[] = [
	{
		label: "Dana terkumpul",
		value: "Rp 412,5 jt",
		change: "+18.2%",
		positive: true,
		hint: "vs. 30 hari sebelumnya",
		tone: "bg-chart-1",
		ticks: [
			[23, "bg-chart-1"],
			[15, "bg-chart-1/92"],
			[10, "bg-chart-1/85"],
			[3, "bg-muted"],
		],
	},
	{
		label: "Konversi donasi",
		value: "78.6%",
		change: "+3.1 pts",
		positive: true,
		hint: "View to paid donation",
		tone: "bg-chart-2",
		ticks: [[13, "bg-chart-2"]],
	},
	{
		label: "Approved campaign",
		value: "86.4%",
		change: "+4.5 pts",
		positive: true,
		hint: "Lolos kurasi & moderasi",
		tone: "bg-chart-4",
		ticks: [
			[23, "bg-chart-4"],
			[12, "bg-chart-4/92"],
		],
	},
	{
		label: "Exception pencairan",
		value: "2.1%",
		change: "−0.4 pts",
		positive: true,
		hint: "Tertunda / revisi dokumen",
		tone: "bg-chart-5",
		ticks: [[17, "bg-chart-5"]],
	},
];

// ------------------------------------------------------- donations over time

export type DailyRuns = {
	day: string;
	automated: number;
	reviewed: number;
	failed: number;
};

const transactionsBySeptemberDay: Array<[number, number, number]> = [
	[4200, 920, 80],
	[4660, 1020, 90],
	[5100, 1100, 100],
	[5500, 1180, 110],
	[5830, 1240, 120],
	[4470, 940, 90],
	[4620, 960, 90],
	[6270, 1290, 120],
	[6220, 1270, 120],
	[6070, 1230, 120],
	[5840, 1170, 120],
	[5540, 1100, 110],
	[3580, 700, 80],
	[3200, 620, 80],
	[4420, 850, 90],
	[4050, 770, 80],
	[3720, 700, 80],
	[3460, 640, 80],
	[3280, 600, 80],
	[1590, 290, 80],
	[1600, 290, 80],
	[3310, 590, 330],
	[3520, 620, 80],
	[3820, 660, 80],
	[4190, 720, 80],
	[4620, 780, 90],
	[3470, 580, 80],
	[3940, 650, 80],
	[5990, 980, 120],
	[6410, 1040, 130],
];

export const dailyRuns: DailyRuns[] = transactionsBySeptemberDay.map(
	([automated, reviewed, failed], index) => ({
		day: `Sep ${index + 1}`,
		automated,
		reviewed,
		failed,
	}),
);

export const totalRuns = dailyRuns.reduce(
	(sum, d) => sum + d.automated + d.reviewed + d.failed,
	0,
);

// -------------------------------------------------- funds raised by category

export type TeamHours = { team: string; hours: number; color: string };

export const teamHours: TeamHours[] = [
	{ team: "Tahfidz & Al-Qur'an", hours: 190, color: "chart-1" },
	{ team: "Kemanusiaan", hours: 99, color: "chart-5" },
	{ team: "Beasiswa Qursus", hours: 74, color: "chart-2" },
	{ team: "Wakaf & Sarana", hours: 49, color: "chart-3" },
];

export const totalHoursSaved = teamHours.reduce((sum, t) => sum + t.hours, 0);

// ------------------------------------------------ campaign target progress

export type WorkflowRate = { name: string; rate: number; runs: number };

export const workflowRates: WorkflowRate[] = [
	{ name: "Beasiswa Hafizh Nusantara", rate: 100, runs: 168 },
	{ name: "Wakaf Mushaf Pelosok", rate: 94, runs: 6240 },
	{ name: "Bantuan Kemanusiaan Palestina", rate: 71, runs: 4812 },
	{ name: "Sedekah Subuh Pendidikan", rate: 68, runs: 3390 },
	{ name: "Renovasi Rumah Tahfidz", rate: 52, runs: 1204 },
	{ name: "Operasional Pengajar Qursus", rate: 31, runs: 812 },
];

// --------------------------------------------- verification & disbursement exceptions

export type ExceptionReason = {
	reason: string;
	count: number;
	severity: "destructive" | "warning" | "primary";
};

export const exceptionReasons: ExceptionReason[] = [
	{
		reason: "Bukti penggunaan dana belum lengkap",
		count: 64,
		severity: "destructive",
	},
	{ reason: "Dokumen KYC / KYB perlu revisi", count: 41, severity: "warning" },
	{ reason: "Selisih rincian RAB pencairan", count: 22, severity: "warning" },
	{
		reason: "Callback payment gateway tertunda",
		count: 18,
		severity: "destructive",
	},
	{
		reason: "Rekening pencairan belum terverifikasi",
		count: 12,
		severity: "primary",
	},
];

export const totalExceptions = exceptionReasons.reduce(
	(sum, e) => sum + e.count,
	0,
);

export const numberFormat = new Intl.NumberFormat("id-ID");
