'use client';

import React from 'react';
import { ALL_GENRES } from '../constants/tmdb-genres';

interface Props {
	items: Array<number>;
}

export default function Genres({ items }: Props) {
	const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
		event.preventDefault();
	};

	return (
		<ul className="text-xs flex flex-wrap gap-2">
			{items.map((id: number, key: number) => {
				const genre = ALL_GENRES.find((elem) => elem.id === id);

				if (!genre) {
					return null;
				}

				return (
					<li key={key}>
						<a
							href={genre.link}
							onClick={handleClick}
							className="block bg-[#FAFAFA] border border-[#D9D9D9] rounded-sm px-1 py-0.5"
						>
							{genre.name}
						</a>
					</li>
				);
			})}
		</ul>
	);
}
