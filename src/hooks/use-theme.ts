import { type ThemeMode, usePreferences } from "./use-preferences";

export type { ThemeMode };

export function useTheme() {
	const { mode, resolvedTheme, setMode } = usePreferences();
	return { mode, resolvedTheme, setMode };
}
