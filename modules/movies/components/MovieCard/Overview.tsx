import { truncateText } from '@/shared/utils/truncateText';

interface Props {
	overview: string;
	scrollable?: boolean;
}

export default function Overview({ overview, scrollable = false }: Props) {
	const desc = truncateText(overview, { maxLength: 240 });

	if (scrollable) {
		return (
			<div className="relative text-xs grow overflow-auto min-h-20">
				<div className="absolute w-full top-0 left-0">{desc}</div>
			</div>
		);
	}

	return <div className="text-xs">{desc}</div>;
}
