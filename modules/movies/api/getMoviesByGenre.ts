import { cookies } from 'next/headers';
import { API_KEY, BASE_URL } from './config';

export async function getMoviesByGenre(genreId: number, page: number) {
	const cookieStore = await cookies();
	const guestSessionId = cookieStore.get('guest_session_id')?.value;

	const discoverUrl = `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&language=ru-RU&page=${page}&sort_by=popularity.desc`;
	const ratedUrl = `${BASE_URL}/guest_session/${guestSessionId}/rated/movies?api_key=${API_KEY}&language=ru-RU`;
	const options = {
		method: 'GET',
		headers: {
			accept: 'application/json',
		},
	};

	const [moviesRes, ratedRes] = await Promise.all([
		fetch(discoverUrl, options),
		guestSessionId
			? fetch(ratedUrl, { ...options, cache: 'no-store' })
			: Promise.resolve(null),
	]);

	if (!moviesRes.ok) {
		throw new Error(`HTTP error: ${moviesRes.status}`);
	}

	const { results, total_pages } = await moviesRes.json();

	const ratedMap = new Map<number, number>();
	if (ratedRes && ratedRes.ok) {
		const ratedData = await ratedRes.json();

		for (const movie of ratedData.results ?? []) {
			if (typeof movie.rating === 'number') {
				ratedMap.set(movie.id, movie.rating);
			}
		}
	}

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
