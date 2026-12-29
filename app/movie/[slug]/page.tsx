import { Suspense } from 'react';
import Loading from '@/app/loading';
import MovieDetailsContent from '@/modules/movies/components/MovieDetails';

interface Props {
	params: Promise<{ slug: string }>;
	searchParams: Promise<{ rating?: string }>;
}

export default function MoviePage({ params, searchParams }: Props) {
	return (
		<>
			<Suspense fallback={<Loading />}>
				<MovieDetailsContent
					params={params}
					searchParams={searchParams}
				/>
			</Suspense>
		</>
	);
}
