import { parseISO, format } from 'date-fns';

interface Props {
	release_date: string;
}

export default function ReleaseDate({ release_date }: Props) {
	const date = format(parseISO(release_date), 'MMMM d, yyyy');

	return <div className="text-xs text-[#827E7E]">{date}</div>;
}
