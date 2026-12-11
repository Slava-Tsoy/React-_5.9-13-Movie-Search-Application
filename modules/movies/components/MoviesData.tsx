import { Empty } from 'antd';
import MovieList from './MovieList';
import MoviesPagination from './MoviesPagination';
import { API_KEY, BASE_URL } from '../api/config';

interface Props {
	query: string;
	page: number;
}

export default async function MoviesData({ query, page }: Props) {
	const url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&language=ru-RU&page=${page}`;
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

	const { results, total_pages, total_results } = await res.json();

	if (!results || results.length === 0) {
		return <Empty description={`No movies found for "${query}"`} />;
	}

	return (
		<>
			<MovieList items={results} />
			<MoviesPagination
				currentPage={page}
				totalPages={total_pages}
				totalResults={total_results}
			/>
		</>
	);
}
