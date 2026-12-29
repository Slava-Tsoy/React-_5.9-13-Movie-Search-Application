import { cookies } from 'next/headers';
import { API_KEY, BASE_URL } from './config';
import { getRatedMoviesMap } from './getRatedMoviesMap';

export async function getMoviesByGenre(genreId: number, page: number) {
	const cookieStore = await cookies();
	const guestSessionId = cookieStore.get('guest_session_id')?.value;
	const discoverUrl = `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&language=ru-RU&page=${page}&sort_by=popularity.desc`;
	const options = {
		method: 'GET',
		headers: {
			accept: 'application/json',
		},
	};

	const [moviesRes, ratedMap] = await Promise.all([
		fetch(discoverUrl, options),
		getRatedMoviesMap(guestSessionId),
	]);

	if (!moviesRes.ok) {
		throw new Error(`HTTP error: ${moviesRes.status}`);
	}

	const { results, total_pages } = await moviesRes.json();

	const enrichedResults = (results ?? []).map(
		(movie: { id: number; poster_path: string | null }) => ({
			...movie,
			poster_path: movie.poster_path ?? '',
			rating: ratedMap.get(movie.id) ?? 0,
		}),
	);

	return {
		results: enrichedResults,
		totalPages: total_pages,
	};
}
