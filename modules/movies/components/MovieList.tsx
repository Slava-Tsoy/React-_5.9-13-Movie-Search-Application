import { JSX } from 'react/jsx-runtime';
import MovieCard from './MovieCard';

export interface Movie {
	map(
		arg0: (
			card: {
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
			},
			key: number,
		) => JSX.Element,
	): import('react').ReactNode;
}

interface Props {
	items: Movie;
}

export default function MovieList({ items }: Props) {
	return (
		<div className="flex flex-wrap gap-4 md:gap-9">
			{items.map(
				(
					card: {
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
					},
					key: number,
				) => {
					return <MovieCard card={card} key={key} />;
				},
			)}
		</div>
	);
}
