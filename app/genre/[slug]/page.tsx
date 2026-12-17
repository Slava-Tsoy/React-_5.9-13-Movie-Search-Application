import { Suspense } from 'react';
import Loading from '@/app/loading';
import GenreMoviesData from '@/modules/movies/components/GenreMoviesData';

interface Props {
	params: Promise<{ slug: string }>;
	searchParams: Promise<{ page?: string }>;
}

export default async function GenrePage({ params, searchParams }: Props) {
	return (
		<>
			<Suspense fallback={<Loading />}>
				<GenreMoviesData params={params} searchParams={searchParams} />
			</Suspense>
		</>
	);
}
