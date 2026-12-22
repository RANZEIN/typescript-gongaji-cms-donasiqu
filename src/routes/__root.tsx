/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: le script de theme doit s'executer avant l'hydratation pour eviter le flash */
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import type { ReactNode } from "react";

import "../styles/globals.css";
import { LoginScreen } from "#/components/auth/login-screen";
import { SidebarProvider } from "#/components/jk/sidebar";
import { AppHeader } from "#/components/layout/app-header";
import { AppSidebar } from "#/components/layout/app-sidebar";
import { AuthProvider, useAuth } from "#/hooks/use-auth";
import { PreferencesProvider } from "#/hooks/use-preferences";

// Theme & font size tersimpan, fallback ke sistem / default.
const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('theme');var t=(s==='light'||s==='dark')?s:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');var r=document.documentElement;r.classList.add(t);r.style.colorScheme=t;var f=localStorage.getItem('fontSize');if(f==='sm')r.style.fontSize='14px';else if(f==='lg')r.style.fontSize='18px';}catch(e){}})();`;

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ title: "Overview — DonasiQu CMS" },
		],
		links: [
			{ rel: "icon", type: "image/svg+xml", href: "/donasiqu-logogram.svg" },
		],
	}),
	shellComponent: RootDocument,
});

function AuthenticatedShell({ children }: { children: ReactNode }) {
	const { user, ready } = useAuth();

	if (!ready) {
		return null;
	}

	if (!user) {
		return <LoginScreen />;
	}

	return (
		<SidebarProvider>
			<AppSidebar />
			<div className="flex min-h-dvh min-w-0 flex-col overflow-x-hidden md:pl-64">
				<AppHeader />
				<main className="min-w-0 flex-1 p-4 sm:p-5">{children}</main>
			</div>
		</SidebarProvider>
	);
}

function RootDocument({ children }: { children: ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
				<HeadContent />
			</head>
			<body className="min-h-dvh bg-background font-sans text-foreground antialiased">
				<PreferencesProvider>
					<AuthProvider>
						<AuthenticatedShell>{children}</AuthenticatedShell>
					</AuthProvider>
				</PreferencesProvider>
				<Scripts />
			</body>
		</html>
	);
}
