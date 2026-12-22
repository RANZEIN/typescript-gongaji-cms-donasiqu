import type { ReactNode } from "react";
import { CardDescription, CardHeader, CardTitle } from "#/components/jk/card";

/** En-tete commun des cartes de la page : titre, sous-titre, action a droite. */
export function CardHeading({
	title,
	description,
	action,
}: {
	title: string;
	description: string;
	action?: ReactNode;
}) {
	return (
		<CardHeader
			direction="row"
			className="flex-wrap items-start justify-between gap-x-4 gap-y-3"
		>
			<div className="flex min-w-0 flex-col gap-1">
				<CardTitle level={2} size="sm" weight="medium">
					{title}
				</CardTitle>
				<CardDescription>{description}</CardDescription>
			</div>
			{action}
		</CardHeader>
	);
}
