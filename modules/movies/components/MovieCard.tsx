import Image from 'next/image';
import { IMG_URL } from '@/modules/movies/api/config';

import Title from './Title';
import ReleaseDate from './ReleaseDate';
import Genres from './Genres';
import { Overview, Description } from './Overview';

export interface Movie {
	id: number;
	title: string;
	original_title: string;
	poster_path: string | null;
	overview: string;
	release_date: string;
	popularity: number;
	vote_average: number;
	vote_count: number;
	genre_ids: Array<number>;
}

interface Props {
	key: number;
	card: Movie;
}

export default function MovieCard({ card }: Props) {
	return (
		<div className="w-full px-3 py-2 bg-white md:p-0 md:w-[calc(50%-1.125rem)] shadow-[0_4px_12px_rgba(0,0,0,0.15)]">
			<div className="flex">
				{card.poster_path && (
					<div className="w-full max-w-16.75 md:max-w-45.75 min-w-0">
						<div className="relative aspect-16.75/25.75 md:aspect-45.75/70.25 w-full">
							<Image
								fill
								sizes="(max-width: 768px) 60vw, 183px"
								className="object-cover"
								src={IMG_URL + card.poster_path}
								alt={card.title}
								loading="eager"
							/>
						</div>
					</div>
				)}
				<div className="flex flex-col gap-2 grow min-w-65.75 px-3 py-0 md:ps-5 md:p-3">
					<Title
						id={card.id}
						title={card.title}
						original_title={card.original_title}
					/>
					<ReleaseDate release_date={card.release_date} />
					<Genres genre_ids={card.genre_ids} />
					{card.overview && <Overview overview={card.overview} />}
				</div>
			</div>
			{card.overview && <Description overview={card.overview} />}
		</div>
	);
}
