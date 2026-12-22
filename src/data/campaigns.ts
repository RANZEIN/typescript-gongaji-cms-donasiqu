import type { BadgeProps } from "#/components/jk/badge";
import type { Kpi } from "./analytics";

export type CampaignCategory =
	| "Tahfidz & Al-Qur'an"
	| "Kemanusiaan"
	| "Beasiswa Qursus"
	| "Wakaf & Sarana";

export type CampaignStatus =
	| "live"
	| "submitted"
	| "under_review"
	| "revision_required"
	| "scheduled"
	| "paused"
	| "closed";

export type RabItem = {
	component: string;
	amount: number;
};

export type CampaignItem = {
	id: string;
	title: string;
	slug: string;
	category: CampaignCategory;
	campaigner: {
		name: string;
		type: "Institusi" | "Perorangan";
		verified: boolean;
	};
	collected: number;
	target: number;
	donors: number;
	daysLeft: number;
	status: CampaignStatus;
	submittedAt: string;
	location: string;
	beneficiaries: number;
	notes?: string;
	rab: RabItem[];
};

export const STATUS_META: Record<
	CampaignStatus,
	{ label: string; variant: BadgeProps["variant"] }
> = {
	live: { label: "Live", variant: "success" },
	submitted: { label: "Submitted", variant: "warning" },
	under_review: { label: "Under Review", variant: "info" },
	revision_required: { label: "Revision Required", variant: "destructive" },
	scheduled: { label: "Scheduled", variant: "info" },
	paused: { label: "Paused", variant: "secondary" },
	closed: { label: "Closed", variant: "secondary" },
};

export const campaignKpis: Kpi[] = [
	{
		label: "Campaign live",
		value: "18",
		change: "+4",
		positive: true,
		hint: "Aktif menerima donasi",
		tone: "bg-chart-3",
		ticks: [
			[28, "bg-chart-3"],
			[16, "bg-chart-3/85"],
		],
	},
	{
		label: "Antrean review",
		value: "6",
		change: "+2 baru",
		positive: true,
		hint: "Submitted & Under Review",
		tone: "bg-chart-1",
		ticks: [[22, "bg-chart-1"]],
	},
	{
		label: "Perlu revisi",
		value: "3",
		change: "−1",
		positive: true,
		hint: "Menunggu perbaikan RAB/media",
		tone: "bg-chart-2",
		ticks: [[14, "bg-chart-2"]],
	},
	{
		label: "Total target aktif",
		value: "Rp 685 jt",
		change: "+12.4%",
		positive: true,
		hint: "Akumulasi target RAB live",
		tone: "bg-chart-4",
		ticks: [
			[24, "bg-chart-4"],
			[12, "bg-chart-4/85"],
		],
	},
];

export const initialCampaigns: CampaignItem[] = [
	{
		id: "CMP-1042",
		title: "Beasiswa Hafizh Nusantara Angkatan IV",
		slug: "beasiswa-hafizh-nusantara-iv",
		category: "Tahfidz & Al-Qur'an",
		campaigner: {
			name: "Yayasan Qubba Tahfidz",
			type: "Institusi",
			verified: true,
		},
		collected: 120_000_000,
		target: 120_000_000,
		donors: 168,
		daysLeft: 12,
		status: "live",
		submittedAt: "10 Des 2026",
		location: "Bandung, Jawa Barat",
		beneficiaries: 40,
		rab: [
			{ component: "Beasiswa & asrama santri (6 bulan)", amount: 85_000_000 },
			{ component: "Mushaf & modul pembelajaran", amount: 20_000_000 },
			{ component: "Operasional & pendampingan", amount: 15_000_000 },
		],
	},
	{
		id: "CMP-1041",
		title: "Wakaf Mushaf Al-Qur'an untuk Pelosok Timur",
		slug: "wakaf-mushaf-pelosok-timur",
		category: "Wakaf & Sarana",
		campaigner: {
			name: "Komunitas Cahaya Mengaji",
			type: "Institusi",
			verified: true,
		},
		collected: 141_000_000,
		target: 150_000_000,
		donors: 6240,
		daysLeft: 19,
		status: "live",
		submittedAt: "08 Des 2026",
		location: "NTT & Maluku",
		beneficiaries: 1500,
		rab: [
			{ component: "Pengadaan 1.500 Mushaf standar", amount: 112_500_000 },
			{ component: "Distribusi logistik kepulauan", amount: 27_500_000 },
			{ component: "Dokumentasi & pelaporan lapangan", amount: 10_000_000 },
		],
	},
	{
		id: "CMP-1040",
		title: "Bantuan Kemanusiaan & Pangan Darurat Palestina",
		slug: "bantuan-kemanusiaan-palestina",
		category: "Kemanusiaan",
		campaigner: {
			name: "QuPeduli Indonesia",
			type: "Institusi",
			verified: true,
		},
		collected: 177_500_000,
		target: 250_000_000,
		donors: 4812,
		daysLeft: 24,
		status: "live",
		submittedAt: "05 Des 2026",
		location: "Gaza & Tepi Barat",
		beneficiaries: 2200,
		rab: [
			{ component: "Paket pangan & air bersih", amount: 180_000_000 },
			{ component: "Obat-obatan & logistik medis", amount: 55_000_000 },
			{ component: "Penyaluran mitra lapangan", amount: 15_000_000 },
		],
	},
	{
		id: "CMP-1039",
		title: "Sedekah Subuh Kelas Tahsin Ibu-Ibu",
		slug: "sedekah-subuh-tahsin-ibu",
		category: "Beasiswa Qursus",
		campaigner: {
			name: "Ustadzah Rahma Sari",
			type: "Perorangan",
			verified: true,
		},
		collected: 0,
		target: 35_000_000,
		donors: 0,
		daysLeft: 30,
		status: "under_review",
		submittedAt: "21 Des 2026",
		location: "Sleman, DI Yogyakarta",
		beneficiaries: 60,
		notes: "Sedang diperiksa Content Moderator: kelengkapan jadwal & RAB.",
		rab: [
			{ component: "Honorarium 4 pengajar (3 bulan)", amount: 24_000_000 },
			{ component: "Buku iqra & modul tahsin", amount: 7_500_000 },
			{ component: "Sewa ruang belajar", amount: 3_500_000 },
		],
	},
	{
		id: "CMP-1038",
		title: "Renovasi Atap Rumah Tahfidz Al-Ikhlas",
		slug: "renovasi-rumah-tahfidz-al-ikhlas",
		category: "Wakaf & Sarana",
		campaigner: {
			name: "Pondok Al-Ikhlas",
			type: "Institusi",
			verified: true,
		},
		collected: 0,
		target: 95_000_000,
		donors: 0,
		daysLeft: 45,
		status: "revision_required",
		submittedAt: "19 Des 2026",
		location: "Garut, Jawa Barat",
		beneficiaries: 85,
		notes:
			"Mohon unggah ulang rincian RAB material bangunan dan foto kondisi atap terkini.",
		rab: [
			{ component: "Rangka baja ringan & genteng", amount: 65_000_000 },
			{ component: "Upah tukang & renovasi plafon", amount: 25_000_000 },
			{ component: "Cadangan tak terduga", amount: 5_000_000 },
		],
	},
	{
		id: "CMP-1037",
		title: "Operasional Pengajar Qursus Online Daerah 3T",
		slug: "operasional-pengajar-qursus-3t",
		category: "Beasiswa Qursus",
		campaigner: {
			name: "Tim Qursus Gongaji",
			type: "Institusi",
			verified: true,
		},
		collected: 24_800_000,
		target: 80_000_000,
		donors: 812,
		daysLeft: 28,
		status: "scheduled",
		submittedAt: "20 Des 2026",
		location: "Nasional (Daring)",
		beneficiaries: 320,
		notes: "Dijadwalkan tayang otomatis pada 25 Des 2026 pukul 07:00 WIB.",
		rab: [
			{ component: "Insentif pengajar bersertifikat", amount: 55_000_000 },
			{ component: "Subsidi kuota belajar santri", amount: 18_000_000 },
			{ component: "Platform & evaluasi", amount: 7_000_000 },
		],
	},
	{
		id: "CMP-1036",
		title: "Paket Buka Puasa & Juz Amma Anak Yatim",
		slug: "paket-buka-puasa-anak-yatim",
		category: "Kemanusiaan",
		campaigner: {
			name: "Ahmad Fauzan",
			type: "Perorangan",
			verified: true,
		},
		collected: 0,
		target: 45_000_000,
		donors: 0,
		daysLeft: 30,
		status: "submitted",
		submittedAt: "22 Des 2026",
		location: "Bekasi, Jawa Barat",
		beneficiaries: 150,
		rab: [
			{ component: "150 paket makanan & santunan", amount: 33_000_000 },
			{ component: "150 buku Juz Amma", amount: 9_000_000 },
			{ component: "Dokumentasi & distribusi", amount: 3_000_000 },
		],
	},
	{
		id: "CMP-1035",
		title: "Beasiswa Santri Penghafal Hadits",
		slug: "beasiswa-santri-penghafal-hadits",
		category: "Tahfidz & Al-Qur'an",
		campaigner: {
			name: "Ma'had Ar-Rahman",
			type: "Institusi",
			verified: true,
		},
		collected: 36_400_000,
		target: 70_000_000,
		donors: 245,
		daysLeft: 8,
		status: "paused",
		submittedAt: "18 Nov 2026",
		location: "Bogor, Jawa Barat",
		beneficiaries: 25,
		notes: "Dijeda sementara sambil menunggu laporan penggunaan tahap 1.",
		rab: [
			{ component: "Uang saku & kitab hadits", amount: 50_000_000 },
			{ component: "Akomodasi asrama", amount: 20_000_000 },
		],
	},
];

export const currencyFormat = new Intl.NumberFormat("id-ID", {
	style: "currency",
	currency: "IDR",
	maximumFractionDigits: 0,
});

