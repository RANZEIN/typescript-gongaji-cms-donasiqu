import { useCallback, useEffect, useState } from "react";

/** `system` suit la preference du systeme ; c'est l'absence de choix enregistre. */
export type ThemeMode = "light" | "dark" | "system";

const STORAGE_KEY = "theme";
const SYNC_EVENT = "donasiqu-theme-change";
const darkQuery = () => window.matchMedia("(prefers-color-scheme: dark)");

function readMode(): ThemeMode {
	try {
		const stored = window.localStorage.getItem(STORAGE_KEY);
		return stored === "light" || stored === "dark" ? stored : "system";
	} catch {
		return "system";
	}
}

/** Pose la classe `light` / `dark` sur <html>, comme le script de `__root`. */
function apply(mode: ThemeMode) {
	const resolved =
		mode === "system" ? (darkQuery().matches ? "dark" : "light") : mode;
	const root = document.documentElement;
	root.classList.remove("light", "dark");
	root.classList.add(resolved);
	root.style.colorScheme = resolved;
}

/**
 * Le theme choisi et son setter. Le theme initial est deja pose par le script
 * de `__root` avant l'hydratation ; ce hook le relit et suit ensuite le systeme
 * tant que le choix est `system`.
 */
export function useTheme() {
	const [mode, setModeState] = useState<ThemeMode>("system");

	useEffect(() => {
		setModeState(readMode());
		const onSync = () => setModeState(readMode());
		window.addEventListener(SYNC_EVENT, onSync);
		window.addEventListener("storage", onSync);
		return () => {
			window.removeEventListener(SYNC_EVENT, onSync);
			window.removeEventListener("storage", onSync);
		};
	}, []);

	useEffect(() => {
		if (mode !== "system") return;
		const query = darkQuery();
		const onChange = () => apply("system");
		query.addEventListener("change", onChange);
		return () => query.removeEventListener("change", onChange);
	}, [mode]);

	const setMode = useCallback((next: ThemeMode) => {
		try {
			if (next === "system") window.localStorage.removeItem(STORAGE_KEY);
			else window.localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// Stockage indisponible : le theme s'applique pour la session.
		}
		apply(next);
		setModeState(next);
		window.dispatchEvent(new Event(SYNC_EVENT));
	}, []);

	return { mode, setMode };
}
