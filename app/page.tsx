import MovieList from '@/modules/movies/components/MovieList';
import { API_KEY, BASE_URL } from '@/modules/movies/api/config';

export default async function Home() {
	const QUERY = 'return';
	const url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${QUERY}&language=ru-RU`;
	const options = {
		method: 'GET',
		headers: {
			accept: 'application/json',
		},
	};

	let items = [];

	try {
		const res = await fetch(url, options);

		if (!res.ok) {
			throw new Error(`HTTP error: ${res.status}`);
		}

		const { results } = await res.json();

		items = results;
	} catch (err: unknown) {
		if (err instanceof Error) {
			throw new Error(err.message);
		} else {
			throw new Error('An unknown error occurred');
		}
	}

	return (
		<>
			<MovieList items={items} />
		</>
	);
}
