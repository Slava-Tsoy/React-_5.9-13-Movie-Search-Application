'use client';

import React from 'react';
import { ALL_GENRES } from '../constants/tmdb-genres';

interface Props {
	genre_ids: Array<number>;
}

export default function Genres({ genre_ids }: Props) {
	const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
		e.preventDefault();
	};

	const handleEnter = (e: React.MouseEvent<HTMLUListElement>) => {
		const el = e.currentTarget;
		const diff = el.scrollWidth - el.clientWidth;

		if (diff > 0) {
			el.style.transform = `translateX(-${diff}px)`;
		}
	};

	const handleLeave = (e: React.MouseEvent<HTMLUListElement>) => {
		e.currentTarget.style.transform = 'translateX(0px)';
	};

	return (
		<div className="overflow-hidden relative after:absolute after:top-0 after:bottom-0 after:left-full after:shadow-[0_0_12px_12px_white]">
			<ul
				onMouseEnter={handleEnter}
				onMouseLeave={handleLeave}
				className="text-xs flex gap-2 transition-transform duration-1000 ease-linear"
			>
				{genre_ids.map((id: number, key: number) => {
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
		</div>
	);
}
