'use client';

import Link from 'next/link';
import { useGenres } from '../../providers/GenresProvider';
import { toCleanSlug } from '@/shared/utils/toCleanSlug';
import { toCapitalize } from '@/shared/utils/toCapitalize';

interface Props {
	genre_ids: number[];
}

export default function DetailsGenres({ genre_ids }: Props) {
	const { genresMap } = useGenres();

	if (!genre_ids || genre_ids.length === 0 || genresMap.size === 0) {
		return null;
	}

	return (
		<ul className="text-xs flex flex-wrap gap-2">
			{genre_ids.map((id: number, key: number) => {
				const genre = genresMap.get(id);

				if (!genre) {
					return null;
				}

				const slug = `${genre.id}-${toCleanSlug(genre.original_name)}`;
				const name = toCapitalize(genre.name);

				return (
					<li key={key}>
						<Link
							href={`/genre/${slug}`}
							className="block border-2 font-bold bg-[#1677ff]/5 text-[#1677ff] border-[#1677ff] rounded-md px-2 py-1 hover:bg-[#1677ff] hover:text-white"
						>
							{name}
						</Link>
					</li>
				);
			})}
		</ul>
	);
}
