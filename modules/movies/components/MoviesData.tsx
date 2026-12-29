import { cookies } from 'next/headers';
import { Empty } from 'antd';
import MovieList from './MovieList';
import MoviesPagination from './MoviesPagination';
import { API_KEY, BASE_URL } from '../api/config';
import { getRatedMoviesMap } from '../api/getRatedMoviesMap';

interface Props {
	query: string;
	page: number;
}

interface RawMovieItem {
	id: number;
	title: string;
	original_title: string;
	poster_path: string;
	overview: string;
	release_date: string;
	popularity: number;
	vote_average: number;
	vote_count: number;
	genre_ids: Array<number>;
	rating?: number;
}

export default async function MoviesData({ query, page }: Props) {
	const cookieStore = await cookies();
	const guestSessionId = cookieStore.get('guest_session_id')?.value;
	const searchUrl = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&language=ru-RU&page=${page}`;
	const options: RequestInit = {
		method: 'GET',
		cache: 'no-store' as const,
		headers: {
			accept: 'application/json',
		},
	};

	const [searchRes, ratedMap] = await Promise.all([
		fetch(searchUrl, options),
		getRatedMoviesMap(guestSessionId),
	]);

	if (!searchRes.ok) {
		throw new Error(`HTTP error: ${searchRes.status}`);
	}

	const { results, total_pages, total_results } = await searchRes.json();

	if (!results || results.length === 0) {
		return <Empty description={`No movies found for "${query}"`} />;
	}

	const enrichedResults = (results as RawMovieItem[]).map((movie) => ({
		...movie,
		poster_path: movie.poster_path ?? '',
		rating: ratedMap.get(movie.id) ?? 0,
	}));

	return (
		<>
			<MovieList items={enrichedResults} />
			<MoviesPagination
				currentPage={page}
				totalPages={total_pages}
				totalResults={total_results}
			/>
		</>
	);
}
