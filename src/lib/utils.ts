import { cn } from "cn";
import { tv } from "tailwind-variants";

/**
 * Une valeur de classe que `cx` sait fusionner. C'est `ClassValue` de cn, sans
 * les fonctions : une `className` de React Aria peut etre une fonction de ses
 * render props, et cn l'ignorerait sans rien dire. Passer par
 * `composeRenderProps` pour la resoudre d'abord.
 */
export type CxValue =
	| string
	| number
	| bigint
	| null
	| boolean
	| undefined
	| CxValue[]
	| ({ [key: string]: unknown } & { apply?: never; call?: never });

/**
 * Assemble des classes (comme clsx) et resout les conflits Tailwind (comme
 * tailwind-merge), en une seule bibliotheque : `cn`.
 */
export function cx(...inputs: CxValue[]) {
	return cn(inputs);
}
export const focusRing = tv({
	base: "outline outline-primary forced-colors:outline-[Highlight] outline-offset-2",
	variants: {
		isFocusVisible: {
			false: "outline-0",
			true: "outline-2",
		},
	},
});
