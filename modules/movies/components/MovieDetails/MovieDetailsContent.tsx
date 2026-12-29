import { notFound } from 'next/navigation';
import { getMovieDetails } from '../../api/getMovieDetails';
import DetailsHeader from './DetailsHeader';
import DetailsPoster from './DetailsPoster';
import DetailsMovieRate from './DetailsMovieRate';
import DetailsVoteBadge from './DetailsVoteBadge';
import DetailsMovieMeta from './DetailsMovieMeta';
import DetailsGenres from './DetailsGenres';

interface Props {
	params: Promise<{ slug: string }>;
	searchParams: Promise<{ rating?: string }>;
}

export default async function MovieDetailsContent({
	params,
	searchParams,
}: Props) {
	const [{ slug }, { rating }] = await Promise.all([params, searchParams]);
	const movieId = Number.parseInt(slug, 10);

	if (!Number.isFinite(movieId) || movieId <= 0) {
		notFound();
	}

	const movie = await getMovieDetails(movieId);

	if (!movie) {
		notFound();
	}

	const genreIds = movie.genres.map((g) => g.id);
	const urlRating = Number(rating) || 0;
	const initialRating = movie.userRating || urlRating;

	return (
		<>
			<DetailsHeader
				title={movie.title}
				original_title={movie.original_title}
			/>

			<div className="flex flex-col gap-4 md:gap-6 md:flex-row">
				<div className="flex flex-col items-center gap-4">
					<DetailsPoster
						poster_path={movie.poster_path}
						title={movie.title}
					/>
				</div>

				<div className="flex flex-1 flex-col gap-4">
					{movie.tagline && (
						<div className="text-sm italic text-gray-500">
							{movie.tagline}
						</div>
					)}
					<div className="flex items-center justify-between gap-4">
						<DetailsMovieRate
							key={`${movie.id}-${initialRating ?? 0}`}
							movieId={movie.id}
							initialRating={initialRating}
						/>
						<DetailsVoteBadge voteAverage={movie.vote_average} />
					</div>

					<DetailsMovieMeta
						release_date={movie.release_date}
						runtime={movie.runtime}
						production_countries={movie.production_countries}
					/>

					{genreIds.length > 0 && (
						<DetailsGenres genre_ids={genreIds} />
					)}

					<div className="text-sm leading-relaxed text-black/85">
						{movie.overview ||
							'No description available for this movie.'}
					</div>
				</div>
			</div>
		</>
	);
}
