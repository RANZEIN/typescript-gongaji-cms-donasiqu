import { Card } from "#/components/jk/card";
import { Link } from "#/components/jk/link";
import { Meter } from "#/components/jk/meter";
import { exceptionReasons, totalExceptions } from "#/data/analytics";
import { CardHeading } from "./card-heading";

const maxCount = Math.max(...exceptionReasons.map((e) => e.count));

export function ExceptionReasonsCard() {
	return (
		<Card className="flex min-w-0 flex-col">
			<CardHeading
				title="Antrean exception & revisi"
				description={`${totalExceptions} kasus · 30 hari`}
				action={
					<Link href="#" className="text-sm">
						Lihat semua
					</Link>
				}
			/>

			<ul className="flex flex-col gap-1">
				{exceptionReasons.map((e) => (
					<li key={e.reason} className="py-1.5">
						<Meter
							label={e.reason}
							value={e.count}
							maxValue={maxCount}
							valueLabel={String(e.count)}
							variant={e.severity}
							className="gap-1.5"
						/>
					</li>
				))}
			</ul>
		</Card>
	);
}
