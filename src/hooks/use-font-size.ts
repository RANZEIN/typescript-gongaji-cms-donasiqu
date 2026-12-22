import { type FontSizeMode, usePreferences } from "./use-preferences";

export type { FontSizeMode };

export function useFontSize() {
	const { fontSize, setFontSize } = usePreferences();
	return { fontSize, setFontSize };
}
