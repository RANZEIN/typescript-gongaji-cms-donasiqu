import { useCallback, useEffect, useState } from "react";

export type FontSizeMode = "sm" | "md" | "lg";

const STORAGE_KEY = "fontSize";

const FONT_SIZE_PX: Record<FontSizeMode, string> = {
	sm: "14px",
	md: "16px",
	lg: "18px",
};

function readFontSize(): FontSizeMode {
	try {
		const stored = window.localStorage.getItem(STORAGE_KEY);
		return stored === "sm" || stored === "lg" ? stored : "md";
	} catch {
		return "md";
	}
}

function apply(size: FontSizeMode) {
	document.documentElement.style.fontSize = FONT_SIZE_PX[size];
}

export function useFontSize() {
	const [fontSize, setFontSizeState] = useState<FontSizeMode>("md");

	useEffect(() => {
		const initial = readFontSize();
		apply(initial);
		setFontSizeState(initial);
	}, []);

	const setFontSize = useCallback((next: FontSizeMode) => {
		try {
			if (next === "md") window.localStorage.removeItem(STORAGE_KEY);
			else window.localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// Ignore storage errors
		}
		apply(next);
		setFontSizeState(next);
	}, []);

	return { fontSize, setFontSize };
}

