import { Suspense } from 'react';
import Loading from './loading';
import MoviesData from '@/modules/movies/components/MoviesData';

export default function Home() {
	return (
		<>
			<Suspense fallback={<Loading />}>
				<MoviesData />
			</Suspense>
		</>
	);
}
