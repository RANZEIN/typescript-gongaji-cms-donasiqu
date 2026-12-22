import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Avatar } from "#/components/jk/avatar";
import { Button } from "#/components/jk/button";
import { Input, InputGroup, InputLeading } from "#/components/jk/input";
import {
	Menu,
	MenuContent,
	MenuHeader,
	MenuIcon,
	MenuItem,
	MenuLabel,
	MenuSection,
	MenuSeparator,
} from "#/components/jk/menu";
import { SidebarToggler } from "#/components/jk/sidebar";
import { useAuth } from "#/hooks/use-auth";
import { type FontSizeMode, useFontSize } from "#/hooks/use-font-size";
import { type ThemeMode, useTheme } from "#/hooks/use-theme";

const AVATAR_URL = "/avatar.webp";

const themes: { id: ThemeMode; label: string; icon: string }[] = [
	{ id: "light", label: "Light", icon: "ph--sun" },
	{ id: "dark", label: "Dark", icon: "ph--moon" },
	{ id: "system", label: "System", icon: "ph--desktop" },
];

const fontSizes: { id: FontSizeMode; label: string; icon: string }[] = [
	{ id: "sm", label: "Small (14px)", icon: "ph--text-aa" },
	{ id: "md", label: "Default (16px)", icon: "ph--text-t" },
	{ id: "lg", label: "Large (18px)", icon: "ph--text-t-bold" },
];

const ROUTE_TITLES: Record<string, string> = {
	"/": "Overview",
	"/campaigns": "Campaign",
	"/verifications": "Verifikasi KYC / KYB",
	"/donations": "Donasi & Transaksi",
	"/disbursements": "Pencairan Dana",
	"/reports": "Laporan Penggunaan",
	"/profile": "Profile",
	"/settings": "Settings",
};

function Breadcrumb() {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const { user } = useAuth();
	const pageLabel = ROUTE_TITLES[pathname] ?? "Overview";

	return (
		<nav aria-label="Breadcrumb" className="min-w-0">
			<ol className="flex items-center gap-1 text-sm">
				<li className="hidden items-center gap-1 text-muted-foreground/70 sm:flex">
					<span
						aria-hidden="true"
						className="iconify ph--squares-four-fill size-3.5"
					/>
					<Link
						to="/"
						className="transition-colors duration-150 hover:text-foreground"
					>
						{user?.roleLabel ?? "Super Admin"}
					</Link>
					<span
						aria-hidden="true"
						className="iconify ph--caret-right size-3.5 text-subtitle-foreground"
					/>
				</li>
				<li>
					<span
						aria-current="page"
						className="truncate text-subtitle-foreground"
					>
						{pageLabel}
					</span>
				</li>
			</ol>
		</nav>
	);
}

/** Avatar du header : profil, reglages, apparence (clair / sombre / systeme), deconnexion. */
function UserMenu() {
	const navigate = useNavigate();
	const { mode, setMode } = useTheme();
	const { fontSize, setFontSize } = useFontSize();
	const { user, logout } = useAuth();
	return (
		<Menu>
			<Button
				variant="outline"
				aria-label="Open user menu"
				className="size-8 overflow-hidden rounded-[10px] p-0 shadow-none"
			>
				<Avatar src={AVATAR_URL} alt="" radius="none" className="size-full" />
			</Button>
			<MenuContent popover={{ placement: "bottom end" }} className="min-w-56">
				<MenuHeader separator>
					<span className="block">{user?.name ?? "Gongaji Admin"}</span>
					<span className="font-normal text-muted-foreground">
						{user?.email ?? "admin@gongaji.id"} · {user?.roleLabel}
					</span>
				</MenuHeader>
				<MenuItem
					textValue="Profile"
					onAction={() => navigate({ to: "/profile" })}
				>
					<MenuIcon aria-hidden="true">
						<span className="iconify ph--user-circle" />
					</MenuIcon>
					<MenuLabel>Profile</MenuLabel>
				</MenuItem>
				<MenuItem
					textValue="Settings"
					onAction={() => navigate({ to: "/settings" })}
				>
					<MenuIcon aria-hidden="true">
						<span className="iconify ph--gear-six" />
					</MenuIcon>
					<MenuLabel>Settings</MenuLabel>
				</MenuItem>
				<MenuSeparator />
				<MenuSection
					label="Appearance"
					selectionMode="single"
					disallowEmptySelection
					selectedKeys={new Set([mode])}
					onSelectionChange={(keys) => {
						const [next] = keys === "all" ? [] : [...keys];
						if (next) setMode(next as ThemeMode);
					}}
				>
					{themes.map((theme) => (
						<MenuItem key={theme.id} id={theme.id} textValue={theme.label}>
							<MenuIcon aria-hidden="true">
								<span className={`iconify ${theme.icon}`} />
							</MenuIcon>
							<MenuLabel>{theme.label}</MenuLabel>
						</MenuItem>
					))}
				</MenuSection>
				<MenuSeparator />
				<MenuSection
					label="Font Size"
					selectionMode="single"
					disallowEmptySelection
					selectedKeys={new Set([fontSize])}
					onSelectionChange={(keys) => {
						const [next] = keys === "all" ? [] : [...keys];
						if (next) setFontSize(next as FontSizeMode);
					}}
				>
					{fontSizes.map((item) => (
						<MenuItem key={item.id} id={item.id} textValue={item.label}>
							<MenuIcon aria-hidden="true">
								<span className={`iconify ${item.icon}`} />
							</MenuIcon>
							<MenuLabel>{item.label}</MenuLabel>
						</MenuItem>
					))}
				</MenuSection>
				<MenuSeparator />
				<MenuItem variant="destructive" textValue="Log out" onAction={logout}>
					<MenuIcon aria-hidden="true" className="text-current">
						<span className="iconify ph--sign-out" />
					</MenuIcon>
					<MenuLabel>Log out</MenuLabel>
				</MenuItem>
			</MenuContent>
		</Menu>
	);
}

/**
 * Barre du haut, calquee sur la maquette Axon : 74px, fond de carte, filet en
 * bas. A droite, recherche, Help et avatar, tous a 32px et coins de 10px.
 */
export function AppHeader() {
	return (
		<header className="sticky top-0 z-40 flex h-18.5 items-center justify-between gap-4 border-b border-border bg-card px-4 sm:px-5">
			<div className="flex min-w-0 items-center gap-2">
				<SidebarToggler aria-label="Open sidebar" className="md:hidden">
					<span
						aria-hidden="true"
						className="iconify ph--sidebar-simple size-4"
					/>
				</SidebarToggler>
				<Breadcrumb />
			</div>

			<div className="flex items-center gap-1.5">
				<search className="hidden w-56 md:block">
					<InputGroup size="sm" className="rounded-[10px] bg-card">
						<InputLeading absolute>
							<span
								aria-hidden="true"
								className="iconify ph--magnifying-glass size-3.5 text-muted-foreground"
							/>
						</InputLeading>
						<Input
							variant="unstyled"
							placeholder="Search…"
							aria-label="Search"
							className="ps-8"
						/>
					</InputGroup>
				</search>
				<Button
					variant="outline"
					size="icon-sm"
					aria-label="Search"
					className="size-8 rounded-[10px] md:hidden"
				>
					<span
						aria-hidden="true"
						className="iconify ph--magnifying-glass size-4"
					/>
				</Button>
				<Button
					variant="outline"
					className="h-8 rounded-[10px] px-2.5 font-normal text-subtitle-foreground"
				>
					Help
				</Button>
				<UserMenu />
			</div>
		</header>
	);
}
