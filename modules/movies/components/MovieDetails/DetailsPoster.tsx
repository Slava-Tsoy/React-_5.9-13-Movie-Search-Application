'use client';

import Poster from '../MovieCard/Poster';

interface Props {
	poster_path: string | null;
	title: string;
}

export default function DetailsPoster({ poster_path, title }: Props) {
	return (
		<div className="relative mx-auto w-full aspect-2/3 min-[381px]:h-96 min-[381px]:w-64 min-[381px]:aspect-auto shrink-0 overflow-hidden rounded-md shadow-md md:mx-0 md:h-105 md:w-70">
			<Poster poster_path={poster_path} title={title} />
		</div>
	);
}
