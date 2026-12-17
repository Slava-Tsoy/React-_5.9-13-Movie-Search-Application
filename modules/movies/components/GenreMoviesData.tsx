import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Empty } from 'antd';
import { MdArrowBack } from 'react-icons/md';
import { getGenres } from '../api/getGenres';
import { getMoviesByGenre } from '../api/getMoviesByGenre';
import MovieList from './MovieList';
import MoviesPagination from './MoviesPagination';
import { toSplitSlug } from '@/shared/utils/toSplitSlug';
import { toCapitalize } from '@/shared/utils/toCapitalize';

interface Props {
	params: Promise<{ slug: string }>;
	searchParams: Promise<{ page?: string }>;
}

export default async function GenreMoviesData({ params, searchParams }: Props) {
	const [{ slug }, resolvedSearchParams] = await Promise.all([
		params,
		searchParams,
	]);
	const genreId = Number.parseInt(slug, 10);

	if (!Number.isFinite(genreId) || genreId <= 0) {
		notFound();
	}

	const currentPage = Math.max(1, Number(resolvedSearchParams.page) || 1);
	const fallbackTitle = toSplitSlug(slug);

	let genreTitle = fallbackTitle || `Genre #${genreId}`;

	try {
		const { genres } = await getGenres();
		const found = genres.find((g) => g.id === genreId);

		if (found) {
			genreTitle = toCapitalize(found.name);
		}
	} catch {
		genreTitle = fallbackTitle || `Genre #${genreId}`;
	}

	const { results, totalPages } = await getMoviesByGenre(
		genreId,
		currentPage,
	);

	return (
		<>
			<div className="flex items-center justify-between gap-4 border-b border-gray-200 pb-4">
				<h1 className="text-xl font-medium text-gray-900">
					{genreTitle}
				</h1>
				<Link
					href="/"
					className="inline-flex items-center gap-0.5 text-sm text-[#1677ff] hover:underline"
				>
					<MdArrowBack className="text-base" />
					<span>Back to Search</span>
				</Link>
			</div>
			{!results || results.length === 0 ? (
				<Empty description="No movies found in this genre" />
			) : (
				<>
					<MovieList items={results} />
					<MoviesPagination
						currentPage={currentPage}
						totalPages={totalPages}
					/>
				</>
			)}
		</>
	);
}
