import { Suspense } from 'react';
import Loading from './loading';
import MoviesTabs from '@/modules/movies/components/MoviesTabs';
import SearchInput from '@/modules/movies/components/SearchInput';
import MoviesData from '@/modules/movies/components/MoviesData';
import RatedMoviesData from '@/modules/movies/components/RatedMoviesData';

interface Props {
	searchParams: Promise<{
		tab?: string;
		query?: string;
		page?: string;
	}>;
}

export default async function Home({ searchParams }: Props) {
	const resolvedParams = await searchParams;
	const activeTab = resolvedParams.tab === 'rated' ? 'rated' : 'search';
	const query = resolvedParams.query || 'return';
	const currentPage = Math.max(1, Number(resolvedParams.page) || 1);

	return (
		<>
			<MoviesTabs activeTab={activeTab} />
			{activeTab === 'search' && (
				<SearchInput defaultValue={resolvedParams.query ?? ''} />
			)}
			<Suspense
				key={`${activeTab}-${query}-${currentPage}`}
				fallback={<Loading />}
			>
				{activeTab === 'search' ? (
					<MoviesData query={query} page={currentPage} />
				) : (
					<RatedMoviesData page={currentPage} />
				)}
			</Suspense>
		</>
	);
}
