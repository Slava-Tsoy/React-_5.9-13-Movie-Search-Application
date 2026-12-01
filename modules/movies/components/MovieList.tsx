'use client';

import { useState, useEffect } from 'react';
import MovieCard from './MovieCard';
import { API_KEY, BASE_URL } from '@/modules/movies/api/config';

export default function MovieList() {
	const [items, setItems] = useState([]);
	const QUERY = 'return';

	useEffect(() => {
		async function fetchMovies() {
			const url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${QUERY}&language=ru-RU`;
			const options = {
				method: 'GET',
				headers: {
					accept: 'application/json',
				},
			};

			try {
				const res = await fetch(url, options);

				if (!res.ok) {
					throw new Error(`Ошибка HTTP: ${res.status}`);
				}

				const { results } = await res.json();

				setItems(results);
			} catch (err: unknown) {
				if (err instanceof Error) {
					console.error(err.message);
				} else {
					console.error('Произошла неизвестная ошибка');
				}
			}
		}

		fetchMovies();
	}, []);

	return (
		<div className="flex flex-wrap gap-9">
			{items.map(
				(
					card: {
						id: number;
						title: string;
						poster_path: string;
						overview: string;
						release_date: string;
						popularity: number;
						vote_average: number;
						vote_count: number;
						genre_ids: Array<number>;
					},
					key: number,
				) => {
					return <MovieCard card={card} key={key} />;
				},
			)}
		</div>
	);
}
