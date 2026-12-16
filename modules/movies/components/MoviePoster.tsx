'use client';

import Image from 'next/image';
import { IMG_URL } from '../api/config';

interface Props {
	poster_path: string | null;
	title: string;
}

export default function MoviePoster({ poster_path, title }: Props) {
	const image_url = poster_path
		? `${IMG_URL + poster_path}`
		: '/no-poster.jpg';

	return (
		<Image
			fill
			sizes="(max-width: 768px) 60vw, 183px"
			className="object-cover"
			src={image_url}
			alt={title}
			loading="eager"
		/>
	);
}
