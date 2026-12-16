'use client';

import { createContext, useContext, useEffect, useState } from 'react';

interface GuestSessionContextValue {
	guestSessionId: string | null;
}

const GuestSessionContext = createContext<GuestSessionContextValue>({
	guestSessionId: null,
});

export const useGuestSession = () => useContext(GuestSessionContext);

const STORAGE_KEY = 'tmdb_guest_session';

export default function GuestSessionProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	const [guestSessionId, setGuestSessionId] = useState<string | null>(null);
	const [error, setError] = useState<Error | null>(null);

	if (error) {
		throw error;
	}

	useEffect(() => {
		let ignore = false;

		async function initGuestSession() {
			const saved = localStorage.getItem(STORAGE_KEY);

			if (saved) {
				try {
					const parsed = JSON.parse(saved) as {
						guest_session_id: string;
						expires_at: string;
					};

					if (new Date(parsed.expires_at).getTime() > Date.now()) {
						document.cookie = `guest_session_id=${parsed.guest_session_id}; path=/; max-age=86400; SameSite=Lax`;

						if (!ignore) {
							setGuestSessionId(parsed.guest_session_id);
						}

						return;
					}
				} catch {
					localStorage.removeItem(STORAGE_KEY);
				}
			}

			try {
				const res = await fetch('/api/guest-session');

				if (!res.ok) {
					throw new Error(`HTTP error: ${res.status}`);
				}

				const data = await res.json();

				if (data.success && data.guest_session_id) {
					localStorage.setItem(
						STORAGE_KEY,
						JSON.stringify({
							guest_session_id: data.guest_session_id,
							expires_at: data.expires_at,
						}),
					);

					document.cookie = `guest_session_id=${data.guest_session_id}; path=/; max-age=86400; SameSite=Lax`;

					if (!ignore) {
						setGuestSessionId(data.guest_session_id);
					}
				} else {
					throw new Error('Failed to retrieve guest session ID');
				}
			} catch (err: unknown) {
				if (!ignore) {
					setError(
						err instanceof Error
							? err
							: new Error('Guest session init failed'),
					);
				}
			}
		}

		initGuestSession();

		return () => {
			ignore = true;
		};
	}, []);

	return (
		<GuestSessionContext.Provider value={{ guestSessionId }}>
			{children}
		</GuestSessionContext.Provider>
	);
}
