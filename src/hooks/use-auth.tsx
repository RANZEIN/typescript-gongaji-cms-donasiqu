import {
	createContext,
	type ReactNode,
	useContext,
	useEffect,
	useState,
} from "react";

export type UserRole = "admin" | "mitra";

export type AuthUser = {
	name: string;
	email: string;
	role: UserRole;
	roleLabel: string;
};

const STORAGE_KEY = "donasiqu_auth_user";

export const DEMO_USERS: Record<UserRole, AuthUser> = {
	admin: {
		name: "Gongaji Admin",
		email: "admin@gongaji.id",
		role: "admin",
		roleLabel: "Super Admin",
	},
	mitra: {
		name: "Yayasan Qubba Tahfidz",
		email: "mitra@qubba.id",
		role: "mitra",
		roleLabel: "Mitra Campaigner",
	},
};

type AuthContextValue = {
	user: AuthUser | null;
	ready: boolean;
	login: (role: UserRole, email?: string) => void;
	logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
	const [user, setUser] = useState<AuthUser | null>(null);
	const [ready, setReady] = useState(false);

	useEffect(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (raw) {
				const parsed = JSON.parse(raw) as AuthUser;
				if (parsed.role === "admin" || parsed.role === "mitra") {
					setUser(parsed);
				}
			}
		} catch {
			// Ignore malformed storage
		} finally {
			setReady(true);
		}
	}, []);

	function login(role: UserRole, email?: string) {
		const base = DEMO_USERS[role];
		const next: AuthUser = {
			...base,
			email: email?.trim() ? email.trim() : base.email,
		};
		setUser(next);
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
		} catch {
			// Ignore storage errors
		}
	}

	function logout() {
		setUser(null);
		try {
			localStorage.removeItem(STORAGE_KEY);
		} catch {
			// Ignore storage errors
		}
	}

	return (
		<AuthContext value={{ user, ready, login, logout }}>{children}</AuthContext>
	);
}

export function useAuth() {
	const ctx = useContext(AuthContext);
	if (!ctx) {
		throw new Error("useAuth must be used inside AuthProvider");
	}
	return ctx;
}
