import { API_KEY, BASE_URL } from './config';

export async function getRatedMoviesMap(
	guestSessionId?: string,
): Promise<Map<number, number>> {
	const ratedMap = new Map<number, number>();
	if (!guestSessionId) return ratedMap;

	const options = {
		method: 'GET',
		cache: 'no-store' as const,
		headers: {
			accept: 'application/json',
		},
	};

	const firstRes = await fetch(
		`${BASE_URL}/guest_session/${guestSessionId}/rated/movies?api_key=${API_KEY}&language=ru-RU&page=1`,
		options,
	);

	if (!firstRes.ok) return ratedMap;

	const firstData = await firstRes.json();
	for (const movie of firstData.results ?? []) {
		if (typeof movie.rating === 'number') {
			ratedMap.set(movie.id, movie.rating);
		}
	}

	const totalPages = Math.min(firstData.total_pages ?? 1, 20);
	if (totalPages > 1) {
		const pagePromises = [];
		for (let p = 2; p <= totalPages; p++) {
			pagePromises.push(
				fetch(
					`${BASE_URL}/guest_session/${guestSessionId}/rated/movies?api_key=${API_KEY}&language=ru-RU&page=${p}`,
					options,
				).then((res) => (res.ok ? res.json() : null)),
			);
		}

		const pagesData = await Promise.all(pagePromises);
		for (const pageData of pagesData) {
			for (const movie of pageData?.results ?? []) {
				if (typeof movie.rating === 'number') {
					ratedMap.set(movie.id, movie.rating);
				}
			}
		}
	}

	return ratedMap;
}
