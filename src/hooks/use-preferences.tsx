import {
	createContext,
	type ReactNode,
	useCallback,
	useContext,
	useEffect,
	useState,
} from "react";

export type ThemeMode = "light" | "dark" | "system";
export type FontSizeMode = "sm" | "md" | "lg";

const THEME_KEY = "theme";
const FONT_KEY = "fontSize";

const FONT_SIZE_PX: Record<FontSizeMode, string> = {
	sm: "14px",
	md: "16px",
	lg: "18px",
};

const darkQuery = () => window.matchMedia("(prefers-color-scheme: dark)");

function readTheme(): ThemeMode {
	try {
		const stored = window.localStorage.getItem(THEME_KEY);
		return stored === "light" || stored === "dark" ? stored : "system";
	} catch {
		return "system";
	}
}

function readFontSize(): FontSizeMode {
	try {
		const stored = window.localStorage.getItem(FONT_KEY);
		return stored === "sm" || stored === "lg" ? stored : "md";
	} catch {
		return "md";
	}
}

function applyTheme(mode: ThemeMode) {
	const resolved =
		mode === "system" ? (darkQuery().matches ? "dark" : "light") : mode;
	const root = document.documentElement;
	root.classList.remove("light", "dark");
	root.classList.add(resolved);
	root.style.colorScheme = resolved;
	return resolved;
}

function applyFontSize(size: FontSizeMode) {
	document.documentElement.style.fontSize = FONT_SIZE_PX[size];
}

type PreferencesContextValue = {
	mode: ThemeMode;
	resolvedTheme: "light" | "dark";
	setMode: (next: ThemeMode) => void;
	fontSize: FontSizeMode;
	setFontSize: (next: FontSizeMode) => void;
};

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
	const [mode, setModeState] = useState<ThemeMode>("system");
	const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">("light");
	const [fontSize, setFontSizeState] = useState<FontSizeMode>("md");

	useEffect(() => {
		const initialTheme = readTheme();
		const initialFont = readFontSize();
		setModeState(initialTheme);
		setResolvedTheme(applyTheme(initialTheme));
		setFontSizeState(initialFont);
		applyFontSize(initialFont);
	}, []);

	useEffect(() => {
		if (mode !== "system") return;
		const query = darkQuery();
		const onChange = () => setResolvedTheme(applyTheme("system"));
		query.addEventListener("change", onChange);
		return () => query.removeEventListener("change", onChange);
	}, [mode]);

	const setMode = useCallback((next: ThemeMode) => {
		try {
			if (next === "system") window.localStorage.removeItem(THEME_KEY);
			else window.localStorage.setItem(THEME_KEY, next);
		} catch {
			// Ignore storage errors
		}
		setResolvedTheme(applyTheme(next));
		setModeState(next);
	}, []);

	const setFontSize = useCallback((next: FontSizeMode) => {
		try {
			if (next === "md") window.localStorage.removeItem(FONT_KEY);
			else window.localStorage.setItem(FONT_KEY, next);
		} catch {
			// Ignore storage errors
		}
		applyFontSize(next);
		setFontSizeState(next);
	}, []);

	return (
		<PreferencesContext
			value={{ mode, resolvedTheme, setMode, fontSize, setFontSize }}
		>
			{children}
		</PreferencesContext>
	);
}

export function usePreferences() {
	const ctx = useContext(PreferencesContext);
	if (!ctx) {
		throw new Error("usePreferences must be used inside PreferencesProvider");
	}
	return ctx;
}

