import { cookies } from 'next/headers';
import { API_KEY, BASE_URL } from './config';

export interface MovieDetails {
	id: number;
	title: string;
	original_title: string;
	tagline: string;
	overview: string;
	poster_path: string | null;
	release_date: string;
	runtime: number | null;
	vote_average: number;
	vote_count: number;
	budget: number;
	revenue: number;
	genres: { id: number; name: string }[];
	production_countries: { iso_3166_1: string; name: string }[];
	userRating: number;
}

export async function getMovieDetails(
	movieId: number,
): Promise<MovieDetails | null> {
	const cookieStore = await cookies();
	const guestSessionId = cookieStore.get('guest_session_id')?.value;

	const movieUrl = `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=ru-RU`;
	const accountStatesUrl = `${BASE_URL}/movie/${movieId}/account_states?api_key=${API_KEY}&guest_session_id=${guestSessionId}`;
	const options = {
		method: 'GET',
		headers: {
			accept: 'application/json',
		},
	};

	const [movieRes, stateRes] = await Promise.all([
		fetch(movieUrl, options),
		guestSessionId
			? fetch(accountStatesUrl, { ...options, cache: 'no-store' })
			: Promise.resolve(null),
	]);

	if (movieRes.status === 404) {
		return null;
	}

	if (!movieRes.ok) {
		throw new Error(`HTTP error: ${movieRes.status}`);
	}

	const movieData = await movieRes.json();

	let userRating = 0;
	if (stateRes && stateRes.ok) {
		const stateData = await stateRes.json();
		if (stateData.rated && typeof stateData.rated.value === 'number') {
			userRating = stateData.rated.value;
		}
	}

	return { ...movieData, userRating };
}
