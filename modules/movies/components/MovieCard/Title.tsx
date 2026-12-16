'use client';

import { useState, type SyntheticEvent, type MouseEvent } from 'react';
import Link from 'next/link';
import { toCleanSlug } from '@/shared/utils/toCleanSlug';

interface Props {
	id: number;
	title: string;
	original_title: string;
}

export default function Title({ id, title, original_title }: Props) {
	const slug = `${id}-${toCleanSlug(original_title)}`;
	const [isHovered, setIsHovered] = useState(false);

	const PIXELS_PER_SECOND = 50;
	const START_DELAY_SECONDS = 0.4;

	const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
		e.preventDefault();
	};

	const handleEnter = (e: SyntheticEvent<HTMLDivElement>) => {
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

	const handleLeave = (e: SyntheticEvent<HTMLDivElement>) => {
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
		<div className="text-xl overflow-hidden whitespace-nowrap relative grow">
			<div
				onMouseEnter={handleEnter}
				onMouseLeave={handleLeave}
				onTouchStart={handleEnter}
				onTouchEnd={handleLeave}
				onTouchCancel={handleLeave}
				className="transition-transform ease-linear"
			>
				<Link href={`/movie/${slug}`} onClick={handleClick}>
					{title}
				</Link>
			</div>
			<div
				className={`pointer-events-none absolute inset-y-0 left-full shadow-[0_0_12px_12px_white] transition-opacity duration-300 ${isHovered ? 'opacity-0 delay-400' : 'opacity-100 delay-0'}`}
			></div>
			<div
				className={`pointer-events-none absolute inset-y-0 right-full shadow-[0_0_12px_12px_white] transition-opacity duration-300 ${isHovered ? 'opacity-100 delay-400' : 'opacity-0 delay-0'}`}
			></div>
		</div>
	);
}
