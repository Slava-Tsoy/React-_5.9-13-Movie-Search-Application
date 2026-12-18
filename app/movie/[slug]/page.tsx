import { Suspense } from 'react';
import Loading from '@/app/loading';
import MovieDetailsContent from '@/modules/movies/components/MovieDetails';

interface Props {
	params: Promise<{
		slug: string;
	}>;
}

export default function MoviePage({ params }: Props) {
	return (
		<>
			<Suspense fallback={<Loading />}>
				<MovieDetailsContent params={params} />
			</Suspense>
		</>
	);
}
