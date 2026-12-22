import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Avatar } from "#/components/jk/avatar";
import { Badge } from "#/components/jk/badge";
import { Button } from "#/components/jk/button";
import { Card } from "#/components/jk/card";
import { Input, InputGroup, InputLeading, Label } from "#/components/jk/input";
import { useAuth } from "#/hooks/use-auth";

export const Route = createFileRoute("/profile")({
	component: ProfilePage,
});

function ProfilePage() {
	const { user, logout } = useAuth();
	const isAdmin = user?.role !== "mitra";

	const [name, setName] = useState(user?.name ?? "Gongaji Admin");
	const [email, setEmail] = useState(user?.email ?? "admin@gongaji.id");
	const [phone, setPhone] = useState("0812-3456-7890");
	const [city, setCity] = useState("Bandung, Jawa Barat");
	const [saved, setSaved] = useState(false);

	function handleSave(e: React.FormEvent) {
		e.preventDefault();
		setSaved(true);
		setTimeout(() => setSaved(false), 2000);
	}

	return (
		<div className="mx-auto flex w-full max-w-7xl min-w-0 flex-col gap-4">
			{/* Page Header */}
			<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
				<div className="flex flex-col gap-1">
					<h1 className="text-base font-medium tracking-tight text-title-foreground">
						Profil Akun
					</h1>
					<p className="text-sm text-muted-foreground">
						Kelola informasi akun, peran aktif, dan keamanan sesi DonasiQu Anda.
					</p>
				</div>
				<Button
					variant="destructive"
					size="sm"
					onPress={logout}
					className="self-start sm:self-auto"
				>
					<span aria-hidden="true" className="iconify ph--sign-out size-4" />
					Log out
				</Button>
			</div>

			{/* 2-Column Profile Grid */}
			<div className="grid gap-4 lg:grid-cols-[20rem_minmax(0,1fr)]">
				{/* Left Summary Card */}
				<Card className="flex min-w-0 flex-col gap-4 self-start p-5">
					<div className="flex items-center gap-3.5">
						<Avatar
							src="/avatar.webp"
							alt={name}
							className="size-14 rounded-xl"
						/>
						<div className="flex min-w-0 flex-col gap-1">
							<h2 className="truncate text-base font-semibold text-title-foreground">
								{name}
							</h2>
							<p className="truncate text-xs text-muted-foreground">{email}</p>
							<div className="flex flex-wrap items-center gap-1.5 pt-0.5">
								<Badge variant={isAdmin ? "default" : "success"} radius="full">
									{user?.roleLabel ?? "Super Admin"}
								</Badge>
								<Badge variant="outline" radius="full">
									Aktif
								</Badge>
							</div>
						</div>
					</div>

					<div className="divide-y divide-border border-t border-border pt-2 text-xs">
						<div className="flex items-center justify-between gap-2 py-2.5">
							<span className="text-muted-foreground">Lokasi</span>
							<span className="font-medium text-foreground">{city}</span>
						</div>
						<div className="flex items-center justify-between gap-2 py-2.5">
							<span className="text-muted-foreground">Hak Akses</span>
							<span className="font-medium text-foreground">
								{isAdmin ? "Penuh (Super Admin)" : "Mitra Campaigner"}
							</span>
						</div>
						<div className="flex items-center justify-between gap-2 pt-2.5">
							<span className="text-muted-foreground">Status Verifikasi</span>
							<span className="inline-flex items-center gap-1 font-medium text-success-text">
								<span className="iconify ph--seal-check-fill size-3.5" />
								Terverifikasi
							</span>
						</div>
					</div>
				</Card>

				{/* Right Forms */}
				<div className="flex min-w-0 flex-col gap-4">
					<Card className="flex min-w-0 flex-col gap-4 p-5">
						<div>
							<h2 className="text-base font-medium tracking-tight text-title-foreground">
								Informasi Dasar
							</h2>
							<p className="text-sm text-muted-foreground">
								Perbarui nama tampilan, email kontak, dan lokasi operasional.
							</p>
						</div>

						<form onSubmit={handleSave} className="flex flex-col gap-4">
							<div className="grid gap-4 sm:grid-cols-2">
								<div className="flex flex-col gap-1.5">
									<Label htmlFor="profile-name">Nama Lengkap / Lembaga</Label>
									<InputGroup size="md" className="rounded-[10px]">
										<InputLeading absolute>
											<span
												aria-hidden="true"
												className="iconify ph--user size-4 text-muted-foreground"
											/>
										</InputLeading>
										<Input
											id="profile-name"
											variant="unstyled"
											value={name}
											onChange={(e) => setName(e.target.value)}
											className="ps-9"
										/>
									</InputGroup>
								</div>

								<div className="flex flex-col gap-1.5">
									<Label htmlFor="profile-email">Email</Label>
									<InputGroup size="md" className="rounded-[10px]">
										<InputLeading absolute>
											<span
												aria-hidden="true"
												className="iconify ph--envelope-simple size-4 text-muted-foreground"
											/>
										</InputLeading>
										<Input
											id="profile-email"
											type="email"
											variant="unstyled"
											value={email}
											onChange={(e) => setEmail(e.target.value)}
											className="ps-9"
										/>
									</InputGroup>
								</div>

								<div className="flex flex-col gap-1.5">
									<Label htmlFor="profile-phone">Nomor Telepon</Label>
									<InputGroup size="md" className="rounded-[10px]">
										<InputLeading absolute>
											<span
												aria-hidden="true"
												className="iconify ph--phone size-4 text-muted-foreground"
											/>
										</InputLeading>
										<Input
											id="profile-phone"
											variant="unstyled"
											value={phone}
											onChange={(e) => setPhone(e.target.value)}
											className="ps-9"
										/>
									</InputGroup>
								</div>

								<div className="flex flex-col gap-1.5">
									<Label htmlFor="profile-city">Kota / Domisili</Label>
									<InputGroup size="md" className="rounded-[10px]">
										<InputLeading absolute>
											<span
												aria-hidden="true"
												className="iconify ph--map-pin size-4 text-muted-foreground"
											/>
										</InputLeading>
										<Input
											id="profile-city"
											variant="unstyled"
											value={city}
											onChange={(e) => setCity(e.target.value)}
											className="ps-9"
										/>
									</InputGroup>
								</div>
							</div>

							<div className="flex flex-wrap items-center justify-end gap-2 border-t border-border pt-3">
								{saved && (
									<span className="text-xs font-medium text-success-text">
										Perubahan profil disimpan
									</span>
								)}
								<Button type="submit" size="sm">
									Simpan Profil
								</Button>
							</div>
						</form>
					</Card>

					<Card className="flex min-w-0 flex-col gap-4 p-5">
						<div>
							<h2 className="text-base font-medium tracking-tight text-title-foreground">
								Keamanan Akun
							</h2>
							<p className="text-sm text-muted-foreground">
								Perbarui kata sandi secara berkala untuk menjaga keamanan akun.
							</p>
						</div>

						<div className="grid gap-4 sm:grid-cols-2">
							<div className="flex flex-col gap-1.5">
								<Label htmlFor="current-password">Password Saat Ini</Label>
								<Input
									id="current-password"
									type="password"
									placeholder="••••••••••••"
								/>
							</div>
							<div className="flex flex-col gap-1.5">
								<Label htmlFor="new-password">Password Baru</Label>
								<Input
									id="new-password"
									type="password"
									placeholder="Minimal 8 karakter"
								/>
							</div>
						</div>

						<div className="flex justify-end border-t border-border pt-3">
							<Button variant="outline" size="sm">
								Perbarui Password
							</Button>
						</div>
					</Card>
				</div>
			</div>
		</div>
	);
}

