import { createFileRoute } from "@tanstack/react-router";
import { AutomationRateCard } from "#/components/analytics/automation-rate-card";
import { ExceptionReasonsCard } from "#/components/analytics/exception-reasons-card";
import { KpiCard } from "#/components/analytics/kpi-card";
import { PageHeader } from "#/components/analytics/page-header";
import { RunsChartCard } from "#/components/analytics/runs-chart-card";
import { TimeSavedCard } from "#/components/analytics/time-saved-card";
import { kpis } from "#/data/analytics";

export const Route = createFileRoute("/")({ component: AnalyticsPage });

function AnalyticsPage() {
	return (
		<div className="mx-auto flex w-full max-w-7xl min-w-0 flex-col gap-4">
			<PageHeader />

			<section
				aria-label="Key metrics"
				className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4"
			>
				{kpis.map((kpi) => (
					<KpiCard key={kpi.label} kpi={kpi} />
				))}
			</section>

			<div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_22.5rem]">
				<RunsChartCard />
				<TimeSavedCard />
			</div>

			<div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_22.5rem]">
				<AutomationRateCard />
				<ExceptionReasonsCard />
			</div>
		</div>
	);
}
