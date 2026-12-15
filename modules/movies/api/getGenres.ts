import { API_KEY, BASE_URL } from './config';

interface RawGenre {
	id: number;
	name: string;
}

export async function getGenres() {
	const urlRu = `${BASE_URL}/genre/movie/list?api_key=${API_KEY}&language=ru-RU`;
	const urlEn = `${BASE_URL}/genre/movie/list?api_key=${API_KEY}&language=en-US`;
	const options = {
		method: 'GET',
		next: { revalidate: 86400 },
		headers: {
			accept: 'application/json',
		},
	};
	const [ruRes, enRes] = await Promise.all([
		fetch(urlRu, options),
		fetch(urlEn, options),
	]);

	if (!ruRes.ok) {
		throw new Error(`TMDB error: ${ruRes.status}`);
	}

	const ruData: { genres: RawGenre[] } = await ruRes.json();
	const enData: { genres: RawGenre[] } = enRes.ok
		? await enRes.json()
		: { genres: [] };

	const enMap = new Map(enData.genres.map((g) => [g.id, g.name]));

	const genres = ruData.genres.map((genre) => ({
		id: genre.id,
		name: genre.name,
		original_name: enMap.get(genre.id) ?? genre.name,
	}));

	return { genres };
}
