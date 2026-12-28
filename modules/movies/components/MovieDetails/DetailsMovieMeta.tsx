import ReleaseDate from '../MovieCard/ReleaseDate';

export interface ProductionCountry {
	iso_3166_1: string;
	name: string;
}

interface Props {
	release_date?: string | null;
	runtime?: number | null;
	production_countries?: ProductionCountry[] | null;
}

export default function DetailsMovieMeta({
	release_date,
	runtime,
	production_countries,
}: Props) {
	const hours = runtime ? Math.floor(runtime / 60) : 0;
	const minutes = runtime ? runtime % 60 : 0;

	return (
		<div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#827E7E]">
			<ReleaseDate release_date={release_date} />
			{runtime ? (
				<div>
					Duration: {hours > 0 ? `${hours}h ` : ''}
					{minutes}m
				</div>
			) : null}
			{production_countries && production_countries.length > 0 && (
				<div>
					Country:{' '}
					{production_countries.map((c) => c.name).join(', ')}
				</div>
			)}
		</div>
	);
}
