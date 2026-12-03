import Image from 'next/image';
import { parseISO, format } from 'date-fns';
import { IMG_URL } from '@/modules/movies/api/config';
import Genres from './Genres';

export interface Movie {
	id: number;
	title: string;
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
	const date = format(parseISO(card.release_date), 'MMMM d, yyyy');

	return (
		<div className="w-full md:w-[calc(50%-1.125rem)] shadow-[0_4px_12px_rgba(0,0,0,0.15)]">
			<div className="flex">
				<div className="relative min-w-45.75 h-70.25">
					<Image
						fill
						sizes="(max-width: 768px) 60px, 183px"
						className="object-cover"
						src={IMG_URL + card.poster_path}
						alt={card.title}
						loading="eager"
					/>
				</div>
				<div className="flex flex-col gap-2 grow min-w-60.75 px-5 py-3">
					<div className="text-xl">{card.title}</div>
					<div className="text-xs text-[#827E7E]">{date}</div>
					<Genres items={card.genre_ids} />
					<div className="relative text-xs grow overflow-hidden">
						<div className="absolute w-full top-0 left-0">
							{card.overview}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
