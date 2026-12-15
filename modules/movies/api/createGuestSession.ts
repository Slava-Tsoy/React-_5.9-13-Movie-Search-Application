import { API_KEY, BASE_URL } from './config';

export async function createGuestSession() {
	const url = `${BASE_URL}/authentication/guest_session/new?api_key=${API_KEY}`;
	const options = {
		method: 'GET',
		cache: 'no-store' as const,
		headers: {
			accept: 'application/json',
		},
	};
	const res = await fetch(url, options);

	if (!res.ok) {
		throw new Error(`TMDB error: ${res.status}`);
	}

	return res.json();
}
