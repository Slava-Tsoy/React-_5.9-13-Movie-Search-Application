'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { message } from 'antd';

export interface Genre {
	id: number;
	name: string;
	original_name: string;
}

interface GenresContextValue {
	genres: Genre[];
	genresMap: Map<number, Genre>;
}

const GenresContext = createContext<GenresContextValue>({
	genres: [],
	genresMap: new Map(),
});

export const useGenres = () => useContext(GenresContext);

export default function GenresProvider({
	children,
	initialGenres = [],
}: {
	children: React.ReactNode;
	initialGenres?: Genre[];
}) {
	const [genres, setGenres] = useState<Genre[]>(initialGenres);

	useEffect(() => {
		let ignore = false;

		async function loadGenres() {
			try {
				const res = await fetch('/api/genres');

				if (!res.ok) {
					throw new Error(`HTTP error: ${res.status}`);
				}

				const data = await res.json();

				if (!ignore && Array.isArray(data.genres)) {
					setGenres(data.genres);
				}
			} catch {
				if (!ignore) {
					message.warning('Failed to load movie genres.');
				}
			}
		}

		loadGenres();

		return () => {
			ignore = true;
		};
	}, []);

	const genresMap = useMemo(
		() => new Map(genres.map((genre) => [genre.id, genre])),
		[genres],
	);

	return (
		<GenresContext.Provider value={{ genres, genresMap }}>
			{children}
		</GenresContext.Provider>
	);
}
