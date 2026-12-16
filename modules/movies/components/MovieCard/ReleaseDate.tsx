import { parseISO, format, isValid } from 'date-fns';

interface Props {
	release_date?: string | null;
}

export default function ReleaseDate({ release_date }: Props) {
	if (!release_date) {
		return (
			<div className="text-xs text-[#827E7E]">Release date unknown</div>
		);
	}

	const parsedDate = parseISO(release_date);

	if (!isValid(parsedDate)) {
		return (
			<div className="text-xs text-[#827E7E]">Release date unknown</div>
		);
	}

	const date = format(parseISO(release_date), 'MMMM d, yyyy');

	return <div className="text-xs text-[#827E7E]">{date}</div>;
}
