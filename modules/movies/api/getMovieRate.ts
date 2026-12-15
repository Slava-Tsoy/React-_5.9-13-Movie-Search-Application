import { API_KEY, BASE_URL } from './config';

export async function getMovieRate(
	movieId: number,
	rating: number,
	guestSessionId: string,
) {
	const url = `${BASE_URL}/movie/${movieId}/rating?api_key=${API_KEY}&guest_session_id=${guestSessionId}`;

	if (rating === 0) {
		const deleteOptions = {
			method: 'DELETE',
			headers: {
				accept: 'application/json',
				'Content-Type': 'application/json;charset=utf-8',
			},
		};
		const deleteRes = await fetch(url, deleteOptions);

		if (!deleteRes.ok) {
			throw new Error(`TMDB error: ${deleteRes.status}`);
		}

		return { success: true };
	}

	const options = {
		method: 'POST',
		headers: {
			accept: 'application/json',
			'Content-Type': 'application/json;charset=utf-8',
		},
		body: JSON.stringify({ value: rating }),
	};
	const res = await fetch(url, options);

	if (!res.ok) {
		throw new Error(`TMDB error: ${res.status}`);
	}

	return res.json();
}
