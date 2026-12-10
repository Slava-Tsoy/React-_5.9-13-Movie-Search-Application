import MovieList from './MovieList';
import { API_KEY, BASE_URL } from '../api/config';

export default async function MoviesData() {
	const QUERY = 'return';
	const url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${QUERY}&language=ru-RU`;
	const options = {
		method: 'GET',
		headers: {
			accept: 'application/json',
		},
	};

	const res = await fetch(url, options);

	if (!res.ok) {
		throw new Error(`HTTP error: ${res.status}`);
	}

	const { results } = await res.json();

	return <MovieList items={results} />;
}
