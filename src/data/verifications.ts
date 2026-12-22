import type { BadgeProps } from "#/components/jk/badge";
import type { Kpi } from "./analytics";

export type PartnerType = "Perorangan" | "Institusi";

export type VerificationStatus =
	| "submitted"
	| "under_review"
	| "revision_required"
	| "approved"
	| "rejected"
	| "suspended";

export type VerificationDocument = {
	name: string;
	status: "valid" | "pending" | "invalid";
};

export type VerificationItem = {
	id: string;
	legalName: string;
	picName: string;
	type: PartnerType;
	city: string;
	email: string;
	phone: string;
	identityNumber: string;
	bankAccount: {
		bank: string;
		number: string;
		holder: string;
	};
	submittedAt: string;
	status: VerificationStatus;
	notes?: string;
	documents: VerificationDocument[];
};

export const VERIFICATION_STATUS_META: Record<
	VerificationStatus,
	{ label: string; variant: BadgeProps["variant"] }
> = {
	submitted: { label: "Submitted", variant: "warning" },
	under_review: { label: "Under Review", variant: "info" },
	revision_required: { label: "Revision Required", variant: "destructive" },
	approved: { label: "Approved", variant: "success" },
	rejected: { label: "Rejected", variant: "destructive" },
	suspended: { label: "Suspended", variant: "secondary" },
};

export const verificationKpis: Kpi[] = [
	{
		label: "Antrean verifikasi",
		value: "6",
		change: "+2 baru",
		positive: true,
		hint: "Submitted & Under Review",
		tone: "bg-chart-1",
		ticks: [[22, "bg-chart-1"]],
	},
	{
		label: "Mitra terverifikasi",
		value: "42",
		change: "+5 bulan ini",
		positive: true,
		hint: "Lolos KYC / KYB aktif",
		tone: "bg-chart-3",
		ticks: [
			[28, "bg-chart-3"],
			[16, "bg-chart-3/85"],
		],
	},
	{
		label: "Perlu revisi data",
		value: "3",
		change: "−1",
		positive: true,
		hint: "Menunggu perbaikan dokumen",
		tone: "bg-chart-2",
		ticks: [[14, "bg-chart-2"]],
	},
	{
		label: "Rata-rata SLA review",
		value: "14 jam",
		change: "−3 jam",
		positive: true,
		hint: "Target maksimal 24 jam",
		tone: "bg-chart-4",
		ticks: [
			[24, "bg-chart-4"],
			[10, "bg-chart-4/85"],
		],
	},
];

export const initialVerifications: VerificationItem[] = [
	{
		id: "KYC-2048",
		legalName: "Yayasan Rumah Qur'an Al-Falah",
		picName: "H. Ridwan Kamiluddin",
		type: "Institusi",
		city: "Bandung, Jawa Barat",
		email: "admin@alfalah-tahfidz.or.id",
		phone: "0812-2345-6789",
		identityNumber: "NPWP 02.451.889.1-422.000",
		bankAccount: {
			bank: "Bank Syariah Indonesia (BSI)",
			number: "7182940012",
			holder: "Yayasan Rumah Qur'an Al-Falah",
		},
		submittedAt: "22 Des 2026",
		status: "submitted",
		documents: [
			{ name: "Akta Pendirian & SK Kemenkumham", status: "pending" },
			{ name: "NPWP Yayasan", status: "valid" },
			{ name: "KTP Penanggung Jawab", status: "valid" },
			{ name: "Surat Kuasa & Rekening Institusi", status: "pending" },
		],
	},
	{
		id: "KYC-2047",
		legalName: "Ustadz Ahmad Fauzan",
		picName: "Ahmad Fauzan",
		type: "Perorangan",
		city: "Bekasi, Jawa Barat",
		email: "ahmad.fauzan@gmail.com",
		phone: "0857-9012-3344",
		identityNumber: "NIK 3275011408920004",
		bankAccount: {
			bank: "Bank Muamalat",
			number: "3010098123",
			holder: "Ahmad Fauzan",
		},
		submittedAt: "21 Des 2026",
		status: "under_review",
		notes: "Verifier sedang mencocokkan selfie KTP dengan data dukcapil.",
		documents: [
			{ name: "Foto e-KTP", status: "valid" },
			{ name: "Selfie dengan e-KTP", status: "pending" },
			{ name: "Buku Tabungan / Rekening Pribadi", status: "valid" },
		],
	},
	{
		id: "KYC-2046",
		legalName: "Pondok Pesantren Daarul Hikmah",
		picName: "K.H. Mahmud Yunus",
		type: "Institusi",
		city: "Garut, Jawa Barat",
		email: "sekretariat@daarulhikmah.id",
		phone: "0813-8877-1122",
		identityNumber: "NPWP 03.112.440.8-443.000",
		bankAccount: {
			bank: "Bank Mandiri",
			number: "1300099812771",
			holder: "Mahmud Yunus",
		},
		submittedAt: "20 Des 2026",
		status: "revision_required",
		notes:
			"Nama pemilik rekening pencairan masih atas nama pribadi, wajib atas nama rekening institusi atau lampirkan surat kuasa resmi.",
		documents: [
			{ name: "Akta Pendirian & Izin Operasional", status: "valid" },
			{ name: "NPWP Lembaga", status: "valid" },
			{ name: "KTP Penanggung Jawab", status: "valid" },
			{ name: "Rekening Institusi / Surat Kuasa", status: "invalid" },
		],
	},
	{
		id: "KYC-2045",
		legalName: "Yayasan Qubba Tahfidz",
		picName: "Dr. Salman Al-Farisi",
		type: "Institusi",
		city: "Bandung, Jawa Barat",
		email: "legal@qubba.id",
		phone: "0811-2233-4455",
		identityNumber: "NPWP 01.998.120.4-422.000",
		bankAccount: {
			bank: "Bank Syariah Indonesia (BSI)",
			number: "7001122334",
			holder: "Yayasan Qubba Tahfidz",
		},
		submittedAt: "10 Des 2026",
		status: "approved",
		documents: [
			{ name: "Akta Pendirian & SK Kemenkumham", status: "valid" },
			{ name: "NPWP Yayasan", status: "valid" },
			{ name: "KTP Penanggung Jawab", status: "valid" },
			{ name: "Rekening Institusi", status: "valid" },
		],
	},
	{
		id: "KYC-2044",
		legalName: "Siti Nurhaliza",
		picName: "Siti Nurhaliza",
		type: "Perorangan",
		city: "Sleman, DI Yogyakarta",
		email: "siti.nurhaliza@yahoo.com",
		phone: "0878-5544-3322",
		identityNumber: "NIK 3404075502950002",
		bankAccount: {
			bank: "BCA Syariah",
			number: "0091827364",
			holder: "Siti Nurhaliza",
		},
		submittedAt: "18 Des 2026",
		status: "approved",
		documents: [
			{ name: "Foto e-KTP", status: "valid" },
			{ name: "Selfie dengan e-KTP", status: "valid" },
			{ name: "Rekening Pribadi", status: "valid" },
		],
	},
	{
		id: "KYC-2043",
		legalName: "Komunitas Peduli Sesama Nusantara",
		picName: "Bagus Pratama",
		type: "Institusi",
		city: "Surabaya, Jawa Timur",
		email: "halo@pedulisesama.org",
		phone: "0819-4455-6677",
		identityNumber: "NPWP 04.772.901.2-611.000",
		bankAccount: {
			bank: "BRI",
			number: "002901003456501",
			holder: "Komunitas Peduli Sesama",
		},
		submittedAt: "15 Des 2026",
		status: "suspended",
		notes:
			"Akses dibatasi sementara karena sedang dilakukan investigasi laporan donatur.",
		documents: [
			{ name: "Legalitas Komunitas", status: "valid" },
			{ name: "KTP Penanggung Jawab", status: "valid" },
			{ name: "Rekening Institusi", status: "valid" },
		],
	},
];

