import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MdArrowBack } from 'react-icons/md';
import { getMovieDetails } from '../../api/getMovieDetails';
import Poster from '../MovieCard/Poster';
import VoteBadge from '../MovieCard/VoteBadge';
import ReleaseDate from '../MovieCard/ReleaseDate';
import Genres from '../MovieCard/Genres';
import MovieRate from '../MovieCard/MovieRate';

interface Props {
	params: Promise<{
		slug: string;
	}>;
}

export default async function MovieDetailsContent({ params }: Props) {
	const { slug } = await params;
	const movieId = Number.parseInt(slug, 10);

	if (!Number.isFinite(movieId) || movieId <= 0) {
		notFound();
	}

	const movie = await getMovieDetails(movieId);

	if (!movie) {
		notFound();
	}

	const genreIds = movie.genres.map((g) => g.id);
	const hours = movie.runtime ? Math.floor(movie.runtime / 60) : 0;
	const minutes = movie.runtime ? movie.runtime % 60 : 0;

	return (
		<>
			<div className="flex items-center justify-between gap-4 border-b border-gray-200 pb-4 md:pb-6">
				<h1 className="text-3xl font-medium text-gray-900">
					{movie.title}
				</h1>
				<Link
					href="/"
					aria-label="Back to search"
					className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-black transition-colors hover:bg-black/5 hover:text-[#1677ff]"
				>
					<MdArrowBack className="text-base" />
				</Link>
			</div>

			<div className="flex flex-col gap-4 md:gap-6 md:flex-row">
				<div className="flex flex-col items-center gap-4">
					<div className="relative mx-auto w-full aspect-2/3 min-[381px]:h-96 min-[381px]:w-64 min-[381px]:aspect-auto shrink-0 overflow-hidden rounded-md shadow-md md:mx-0 md:h-105 md:w-70">
						<Poster
							poster_path={movie.poster_path}
							title={movie.title}
						/>
					</div>

					<div className="flex flex-col gap-2">
						<div className="text-xs text-gray-500">
							Your rating:
						</div>
						<MovieRate
							movieId={movie.id}
							initialRating={movie.userRating}
						/>
					</div>
				</div>

				<div className="flex flex-1 flex-col gap-4">
					<div className="flex items-start justify-between gap-4">
						<div>
							<h2 className="text-2xl font-medium text-black">
								{movie.title}
							</h2>
							{movie.original_title !== movie.title && (
								<div className="text-sm text-gray-400">
									{movie.original_title}
								</div>
							)}
						</div>
						<VoteBadge
							voteAverage={movie.vote_average}
							size="w-10 h-10"
						/>
					</div>

					{movie.tagline && (
						<div className="text-sm italic text-gray-500">
							{movie.tagline}
						</div>
					)}

					<div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#827E7E]">
						<ReleaseDate release_date={movie.release_date} />
						{movie.runtime ? (
							<div>
								Duration: {hours > 0 ? `${hours}h ` : ''}
								{minutes}m
							</div>
						) : null}
						{movie.production_countries.length > 0 && (
							<div>
								Country:{' '}
								{movie.production_countries
									.map((c) => c.name)
									.join(', ')}
							</div>
						)}
					</div>

					{genreIds.length > 0 && <Genres genre_ids={genreIds} />}

					<div className="text-sm leading-relaxed text-black/85">
						{movie.overview ||
							'No description available for this movie.'}
					</div>
				</div>
			</div>
		</>
	);
}
