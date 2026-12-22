import { Link, useRouterState } from "@tanstack/react-router";
import {
	SidebarBase,
	SidebarClose,
	SidebarOverlayElement,
	useSidebarContext,
} from "#/components/jk/sidebar";
import { type NavItem, navGroups } from "#/data/analytics";
import { type UserRole, useAuth } from "#/hooks/use-auth";
import { BrandLogo } from "./brand-logo";

function SidebarNavItem({
	item,
	pathname,
	role,
	onNavigate,
}: {
	item: NavItem;
	pathname: string;
	role: UserRole;
	onNavigate?: () => void;
}) {
	const displayLabel =
		role === "mitra" && item.mitraLabel ? item.mitraLabel : item.label;
	const itemClass =
		"flex h-8 w-full items-center gap-2 rounded-lg border border-transparent px-2.5 text-sm text-muted-foreground transition-colors hover:bg-(--overlay-light) hover:text-foreground aria-[current=page]:border-border aria-[current=page]:bg-card aria-[current=page]:text-foreground aria-[current=page]:shadow-xs";

	const inner = (
		<>
			<span
				aria-hidden="true"
				className={`iconify size-3.5 shrink-0 ${item.icon} in-aria-[current=page]:text-primary`}
			/>
			<span className="flex-1 truncate text-left">{displayLabel}</span>
			{item.badge && (
				<span className="shrink-0 rounded-md bg-card px-1.5 text-xs tabular-nums text-foreground shadow-xs ring-1 ring-border">
					{item.badge}
				</span>
			)}
		</>
	);

	if (item.href === "#") {
		return (
			<li>
				<span
					aria-disabled="true"
					className={`${itemClass} cursor-default hover:bg-transparent hover:text-muted-foreground`}
				>
					{inner}
				</span>
			</li>
		);
	}

	const isCurrent =
		item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

	return (
		<li>
			<Link
				to={item.href}
				activeOptions={{ exact: item.href === "/" }}
				aria-current={isCurrent ? "page" : undefined}
				onClick={onNavigate}
				className={itemClass}
			>
				{inner}
			</Link>
		</li>
	);
}

export function AppSidebar() {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const { user } = useAuth();
	const { closeSidebar } = useSidebarContext();
	const role: UserRole = user?.role ?? "admin";
	const visibleGroups = navGroups.filter(
		(g) => !g.roles || g.roles.includes(role),
	);

	return (
		<>
			<SidebarOverlayElement className="invisible opacity-0 transition-all duration-200 ease-linear fx-open:visible fx-open:opacity-100 md:hidden" />

			<SidebarBase className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] -translate-x-full flex-col border-r border-border bg-card shadow-xl transition-transform duration-200 ease-linear fx-open:translate-x-0 md:w-64 md:translate-x-0 md:bg-surface-background md:shadow-none md:transition-none">
				<div className="flex h-16 shrink-0 items-center justify-between px-5">
					<BrandLogo />
					<SidebarClose aria-label="Tutup sidebar" className="md:hidden">
						<span aria-hidden="true" className="iconify ph--x size-4" />
					</SidebarClose>
				</div>

				<nav
					aria-label="Main"
					className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-6"
				>
					{visibleGroups.map((group, index) => (
						<section
							key={group.title}
							aria-labelledby={`nav-${group.title}`}
							className={index > 0 ? "border-t border-border pt-4" : ""}
						>
							<h2
								id={`nav-${group.title}`}
								className="px-2.5 pb-2 text-sm text-muted-foreground/80"
							>
								{group.title}
							</h2>
							<ul className="flex flex-col gap-0.5">
								{group.items
									.filter((item) => !item.roles || item.roles.includes(role))
									.map((item) => (
										<SidebarNavItem
											key={item.label}
											item={item}
											pathname={pathname}
											role={role}
											onNavigate={closeSidebar}
										/>
									))}
							</ul>
						</section>
					))}
				</nav>
			</SidebarBase>
		</>
	);
}
