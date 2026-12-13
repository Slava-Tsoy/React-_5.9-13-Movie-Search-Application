import { truncateText } from '@/shared/utils/truncateText';

interface Props {
	overview: string;
}

export function Overview({ overview }: Props) {
	const desc = truncateText(overview, { maxLength: 240 });

	return (
		<div className="relative text-xs grow overflow-auto min-h-20">
			<div className="absolute w-full top-0 left-0">{desc}</div>
		</div>
	);
}

export function Description({ overview }: Props) {
	const desc = truncateText(overview, { maxLength: 240 });

	return <div className="text-xs">{desc}</div>;
}
