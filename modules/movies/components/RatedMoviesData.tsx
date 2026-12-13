import { cookies } from 'next/headers';
import { Empty } from 'antd';
import MovieList from './MovieList';
import MoviesPagination from './MoviesPagination';
import { API_KEY, BASE_URL } from '../api/config';

interface Props {
	page: number;
}

export default async function RatedMoviesData({ page }: Props) {
	const cookieStore = await cookies();
	const guestSessionId = cookieStore.get('guest_session_id')?.value;

	if (!guestSessionId) {
		return <Empty description="You haven't rated any movies yet" />;
	}

	const url = `${BASE_URL}/guest_session/${guestSessionId}/rated/movies?api_key=${API_KEY}&language=ru-RU&page=${page}&sort_by=created_at.desc`;
	const options = {
		method: 'GET',
		cache: 'no-store' as const,
		headers: {
			accept: 'application/json',
		},
	};
	const res = await fetch(url, options);

	if (res.status === 404) {
		return <Empty description="You haven't rated any movies yet" />;
	}

	if (!res.ok) {
		throw new Error(`HTTP error: ${res.status}`);
	}

	const { results, total_pages, total_results } = await res.json();

	if (!results || results.length === 0) {
		return <Empty description="You haven't rated any movies yet" />;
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
