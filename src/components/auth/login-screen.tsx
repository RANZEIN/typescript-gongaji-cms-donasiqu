import { useState } from "react";
import { Badge } from "#/components/jk/badge";
import { Button } from "#/components/jk/button";
import { Card } from "#/components/jk/card";
import { Input, InputGroup, InputLeading, Label } from "#/components/jk/input";
import { DEMO_USERS, type UserRole, useAuth } from "#/hooks/use-auth";
import { useTheme } from "#/hooks/use-theme";

export function LoginScreen() {
	const { login } = useAuth();
	const { resolvedTheme, setMode } = useTheme();
	const [role, setRole] = useState<UserRole>("admin");
	const [email, setEmail] = useState(DEMO_USERS.admin.email);
	const [password, setPassword] = useState("••••••••••••");

	function selectRole(nextRole: UserRole) {
		setRole(nextRole);
		setEmail(DEMO_USERS[nextRole].email);
	}

	function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		login(role, email);
	}

	return (
		<div className="relative flex min-h-dvh flex-col items-center justify-center bg-background px-4 py-8">
			<div className="absolute top-4 right-4">
				<Button
					variant="outline"
					size="icon-sm"
					aria-label="Ganti tema"
					onPress={() => setMode(resolvedTheme === "dark" ? "light" : "dark")}
					className="size-8 rounded-[10px]"
				>
					<span
						aria-hidden="true"
						className={`iconify size-4 ${
							resolvedTheme === "dark" ? "ph--sun" : "ph--moon"
						}`}
					/>
				</Button>
			</div>

			<div className="flex w-full max-w-md flex-col gap-5">
				{/* Brand Header */}
				<div className="flex flex-col items-center gap-2 text-center">
					<div className="flex items-center gap-2.5">
						<img
							src="/donasiqu-logogram.svg"
							alt=""
							aria-hidden="true"
							className="size-9 shrink-0"
						/>
						<span className="text-xl font-semibold tracking-tight text-title-foreground">
							DonasiQu
						</span>
					</div>
					<p className="text-sm text-muted-foreground">
						CMS &amp; Portal Crowdfunding Ekosistem Gongaji
					</p>
				</div>

				<Card className="flex flex-col gap-5 p-4 sm:p-6">
					<div className="flex flex-col gap-1">
						<h1 className="text-base font-semibold tracking-tight text-title-foreground">
							Masuk ke Dashboard
						</h1>
						<p className="text-xs text-muted-foreground">
							Pilih peran akun untuk mengakses fitur sesuai hak akses Anda.
						</p>
					</div>

					{/* Role Selector Cards */}
					<div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
						<button
							type="button"
							onClick={() => selectRole("admin")}
							className={`flex cursor-pointer flex-col items-start gap-1.5 rounded-xl border p-3 text-left transition-colors ${
								role === "admin"
									? "border-primary bg-primary/8"
									: "border-border bg-(--section-bg) hover:border-(--border-strong)"
							}`}
						>
							<div className="flex w-full items-center justify-between gap-1">
								<span className="iconify ph--shield-check-fill size-4 text-primary" />
								<Badge
									variant={role === "admin" ? "default" : "secondary"}
									radius="full"
								>
									Semua Fitur
								</Badge>
							</div>
							<span className="text-sm font-medium text-title-foreground">
								Super Admin
							</span>
							<span className="text-xs text-muted-foreground">
								Moderasi, KYC/KYB, pencairan &amp; audit
							</span>
						</button>

						<button
							type="button"
							onClick={() => selectRole("mitra")}
							className={`flex cursor-pointer flex-col items-start gap-1.5 rounded-xl border p-3 text-left transition-colors ${
								role === "mitra"
									? "border-primary bg-primary/8"
									: "border-border bg-(--section-bg) hover:border-(--border-strong)"
							}`}
						>
							<div className="flex w-full items-center justify-between gap-1">
								<span className="iconify ph--megaphone-fill size-4 text-chart-3" />
								<Badge
									variant={role === "mitra" ? "success" : "secondary"}
									radius="full"
								>
									Terbatas
								</Badge>
							</div>
							<span className="text-sm font-medium text-title-foreground">
								Mitra
							</span>
							<span className="text-xs text-muted-foreground">
								Kelola campaign, donasi, &amp; KYC
							</span>
						</button>
					</div>

					{/* Login Form */}
					<form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
						<div className="flex flex-col gap-1.5">
							<Label htmlFor="login-email">Email</Label>
							<InputGroup size="md" className="rounded-[10px]">
								<InputLeading absolute>
									<span
										aria-hidden="true"
										className="iconify ph--envelope-simple size-4 text-muted-foreground"
									/>
								</InputLeading>
								<Input
									id="login-email"
									type="email"
									variant="unstyled"
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									required
									className="ps-9"
								/>
							</InputGroup>
						</div>

						<div className="flex flex-col gap-1.5">
							<Label htmlFor="login-password">Password</Label>
							<InputGroup size="md" className="rounded-[10px]">
								<InputLeading absolute>
									<span
										aria-hidden="true"
										className="iconify ph--lock-simple size-4 text-muted-foreground"
									/>
								</InputLeading>
								<Input
									id="login-password"
									type="password"
									variant="unstyled"
									value={password}
									onChange={(e) => setPassword(e.target.value)}
									required
									className="ps-9"
								/>
							</InputGroup>
						</div>

						<Button type="submit" className="mt-1 w-full">
							Masuk sebagai{" "}
							{role === "admin" ? "Super Admin" : "Mitra Campaigner"}
						</Button>
					</form>
				</Card>
			</div>
		</div>
	);
}
