/**
 * Donnees de demonstration de la page Analytics.
 *
 * Tout ce que la page affiche vient d'ici : les composants ne contiennent
 * aucun chiffre en dur. Pour brancher une vraie source, remplacer ces
 * constantes par le resultat d'un loader de route.
 */

// ------------------------------------------------------------------ navigation

export type NavItem = {
	label: string;
	icon: string;
	href: string;
	badge?: string;
	current?: boolean;
};

export type NavGroup = { title: string; items: NavItem[] };

export const navGroups: NavGroup[] = [
	{
		title: "Workspace",
		items: [
			{ label: "Overview", icon: "ph--house", href: "#" },
			{ label: "Workflows", icon: "ph--flow-arrow", href: "#" },
			{ label: "Templates", icon: "ph--squares-four", href: "#", badge: "180" },
			{ label: "Workflow Builder", icon: "ph--tree-structure", href: "#" },
			{ label: "AI Configuration", icon: "ph--sparkle", href: "#" },
			{ label: "Test Run", icon: "ph--play-circle", href: "#" },
			{ label: "Review Queue", icon: "ph--tray", href: "#" },
			{ label: "Analytics", icon: "ph--chart-bar", href: "/", current: true },
		],
	},
	{
		title: "Operations",
		items: [
			{ label: "Runs & Logs", icon: "ph--list-bullets", href: "#" },
			{ label: "Exceptions", icon: "ph--warning-circle", href: "#" },
			{ label: "Connectors", icon: "ph--plugs-connected", href: "#" },
			{ label: "Data Sources", icon: "ph--database", href: "#" },
		],
	},
	{
		title: "Administration",
		items: [
			{ label: "Team & Permissions", icon: "ph--users-three", href: "#" },
			{ label: "Notifications", icon: "ph--bell", href: "#", badge: "78" },
			{ label: "Usage & Billing", icon: "ph--credit-card", href: "#" },
			{ label: "Audit Log", icon: "ph--clock-counter-clockwise", href: "#" },
			{ label: "System Settings", icon: "ph--gear-six", href: "#" },
		],
	},
];

// ------------------------------------------------------------------------ KPI

export type Kpi = {
	label: string;
	value: string;
	/** Variation affichee telle quelle (deja signee). */
	change: string;
	/** La variation est-elle une bonne nouvelle ? Donne la couleur. */
	positive: boolean;
	hint: string;
	/** Couleur du filet d'accent et de son point : un palier --chart-n. */
	tone: string;
	/**
	 * Barrettes remplies de la jauge, dans l'ordre : [nombre, classe de fond].
	 * La suite de la jauge (jusqu'a `KPI_TICKS`) est grise.
	 */
	ticks: [number, string][];
};

/** Nombre de barrettes d'une jauge, comme la maquette. */
export const KPI_TICKS = 78;

export const kpis: Kpi[] = [
	{
		label: "Hours saved",
		value: "412 h",
		change: "+18.2%",
		positive: true,
		hint: "vs. previous 30 days",
		tone: "bg-chart-1",
		ticks: [
			[23, "bg-chart-1"],
			[15, "bg-chart-1/92"],
			[10, "bg-chart-1/85"],
			[3, "bg-muted"],
		],
	},
	{
		label: "Automation rate",
		value: "78.6%",
		change: "+3.1 pts",
		positive: true,
		hint: "Runs with no human step",
		tone: "bg-chart-2",
		ticks: [[13, "bg-chart-2"]],
	},
	{
		label: "Cost per run",
		value: "$0.042",
		change: "−8.0%",
		positive: true,
		hint: "Model + compute",
		tone: "bg-chart-4",
		ticks: [
			[23, "bg-chart-4"],
			[12, "bg-chart-4/92"],
		],
	},
	{
		label: "Exception rate",
		value: "2.1%",
		change: "−0.4 pts",
		positive: true,
		hint: "Failed or rejected",
		tone: "bg-chart-5",
		ticks: [[17, "bg-chart-5"]],
	},
];

// ------------------------------------------------------------ runs over time

export type DailyRuns = {
	day: string;
	automated: number;
	reviewed: number;
	failed: number;
};

const runsBySeptemberDay: Array<[number, number, number]> = [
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

export const dailyRuns: DailyRuns[] = runsBySeptemberDay.map(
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

// ---------------------------------------------------------- time saved by team

export type TeamHours = { team: string; hours: number; color: string };

/** `color` : cle de couleur du graphique jk-board (chart-1..5). */
export const teamHours: TeamHours[] = [
	{ team: "Finance", hours: 190, color: "chart-1" },
	{ team: "Support", hours: 99, color: "chart-5" },
	{ team: "Sales", hours: 74, color: "chart-2" },
	{ team: "Operations", hours: 49, color: "chart-3" },
];

export const totalHoursSaved = teamHours.reduce((sum, t) => sum + t.hours, 0);

// ------------------------------------------------- automation rate by workflow

export type WorkflowRate = { name: string; rate: number; runs: number };

export const workflowRates: WorkflowRate[] = [
	{ name: "Revenue Sync", rate: 100, runs: 168 },
	{ name: "Support Ticket Routing", rate: 94, runs: 6240 },
	{ name: "Invoice Triage", rate: 71, runs: 4812 },
	{ name: "Lead Qualification", rate: 68, runs: 3390 },
	{ name: "Customer Refunds", rate: 52, runs: 1204 },
	{ name: "PO Matching", rate: 31, runs: 812 },
];

// --------------------------------------------------------- exception reasons

export type ExceptionReason = {
	reason: string;
	count: number;
	severity: "destructive" | "warning" | "primary";
};

export const exceptionReasons: ExceptionReason[] = [
	{ reason: "PO not found", count: 64, severity: "destructive" },
	{ reason: "Low confidence: vendor", count: 41, severity: "warning" },
	{ reason: "Duplicate invoice", count: 22, severity: "warning" },
	{ reason: "Connector auth expired", count: 18, severity: "destructive" },
	{ reason: "Amount mismatch", count: 12, severity: "primary" },
];

export const totalExceptions = exceptionReasons.reduce(
	(sum, e) => sum + e.count,
	0,
);

export const numberFormat = new Intl.NumberFormat("en-US");
