'use client';

import { useState, type SyntheticEvent, type MouseEvent } from 'react';
import Link from 'next/link';
import { useGenres } from '../../providers/GenresProvider';
import { toCleanSlug } from '@/shared/utils/toCleanSlug';

interface Props {
	genre_ids: number[];
}

export default function Genres({ genre_ids }: Props) {
	const [isHovered, setIsHovered] = useState(false);
	const { genresMap } = useGenres();

	if (!genre_ids || genre_ids.length === 0 || genresMap.size === 0) {
		return null;
	}

	const PIXELS_PER_SECOND = 50;
	const START_DELAY_SECONDS = 0.4;

	const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
		e.preventDefault();
	};

	const handleEnter = (e: SyntheticEvent<HTMLUListElement>) => {
		const el = e.currentTarget;
		const diff = el.scrollWidth - el.clientWidth;

		if (diff > 0) {
			setIsHovered(true);

			const duration = Math.max(diff / PIXELS_PER_SECOND, 0.5);

			el.style.transitionDelay = `${START_DELAY_SECONDS}s`;
			el.style.transitionDuration = `${duration}s`;
			el.style.transform = `translateX(-${diff}px)`;
		}
	};

	const handleLeave = (e: SyntheticEvent<HTMLUListElement>) => {
		const el = e.currentTarget;
		const diff = el.scrollWidth - el.clientWidth;

		setIsHovered(false);

		el.style.transitionDelay = '0s';

		if (diff > 0) {
			const returnDuration = Math.max(
				diff / (PIXELS_PER_SECOND * 1.5),
				0.3,
			);

			el.style.transitionDuration = `${returnDuration}s`;
		}

		e.currentTarget.style.transform = 'translateX(0px)';
	};

	return (
		<div className="overflow-hidden relative">
			<ul
				onMouseEnter={handleEnter}
				onMouseLeave={handleLeave}
				onTouchStart={handleEnter}
				onTouchEnd={handleLeave}
				onTouchCancel={handleLeave}
				className="text-xs flex gap-2 transition-transform ease-linear"
			>
				{genre_ids.map((id: number, key: number) => {
					const genre = genresMap.get(id);

					if (!genre) {
						return null;
					}

					const slug = `${genre.id}-${toCleanSlug(genre.original_name)}`;

					return (
						<li key={key}>
							<Link
								href={`/genre/${slug}`}
								onClick={handleClick}
								className="block bg-[#FAFAFA] border border-[#D9D9D9] rounded-sm px-1 py-0.5 text-nowrap"
							>
								{genre.name}
							</Link>
						</li>
					);
				})}
			</ul>
			<div
				className={`pointer-events-none absolute inset-y-0 left-full shadow-[0_0_12px_12px_white] transition-opacity duration-300 ${isHovered ? 'opacity-0 delay-400' : 'opacity-100 delay-0'}`}
			></div>
			<div
				className={`pointer-events-none absolute inset-y-0 right-full shadow-[0_0_12px_12px_white] transition-opacity duration-300 ${isHovered ? 'opacity-100 delay-400' : 'opacity-0 delay-0'}`}
			></div>
		</div>
	);
}
