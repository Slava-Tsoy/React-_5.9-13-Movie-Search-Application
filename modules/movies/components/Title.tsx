'use client';

import React from 'react';
import { toCleanSlug } from '@/shared/utils/toCleanSlug';

interface Props {
	id: number;
	title: string;
	original_title: string;
}

export default function Title({ id, title, original_title }: Props) {
	const slug = toCleanSlug(original_title);
	const link = `${id}-${slug}`;

	const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
		e.preventDefault();
	};

	const handleEnter = (e: React.MouseEvent<HTMLDivElement>) => {
		const el = e.currentTarget;
		const diff = el.scrollWidth - el.clientWidth;

		if (diff > 0) {
			el.style.transform = `translateX(-${diff}px)`;
		}
	};

	const handleLeave = (e: React.MouseEvent<HTMLDivElement>) => {
		e.currentTarget.style.transform = 'translateX(0px)';
	};

	return (
		<div className="text-xl overflow-hidden whitespace-nowrap relative after:absolute after:top-0 after:bottom-0 after:left-full after:shadow-[0_0_12px_12px_white]">
			<div
				onMouseEnter={handleEnter}
				onMouseLeave={handleLeave}
				className="transition-transform duration-1000 ease-linear"
			>
				<a href={link} onClick={handleClick}>
					{title}
				</a>
			</div>
		</div>
	);
}
