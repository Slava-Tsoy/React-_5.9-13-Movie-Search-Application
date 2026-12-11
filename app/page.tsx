import { Suspense } from 'react';
import Loading from './loading';
import SearchInput from '@/modules/movies/components/SearchInput';
import MoviesData from '@/modules/movies/components/MoviesData';

interface Props {
	searchParams: Promise<{
		query?: string;
		page?: string;
	}>;
}

export default async function Home({ searchParams }: Props) {
	const resolvedParams = await searchParams;
	const query = resolvedParams.query || 'return';
	const currentPage = Math.max(1, Number(resolvedParams.page) || 1);

	return (
		<>
			<SearchInput defaultValue={resolvedParams.query ?? ''} />
			<Suspense key={`${query}-${currentPage}`} fallback={<Loading />}>
				<MoviesData query={query} page={currentPage} />
			</Suspense>
		</>
	);
}
