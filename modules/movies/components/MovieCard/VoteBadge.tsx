interface Props {
	voteAverage: number;
}

function getBorderColor(vote: number): string {
	if (vote >= 0 && vote <= 3) return 'border-[#E90000]';
	if (vote > 3 && vote <= 5) return 'border-[#E97E00]';
	if (vote > 5 && vote <= 7) return 'border-[#E9D100]';
	return 'border-[#66E900]';
}

export default function VoteBadge({ voteAverage }: Props) {
	const safeVote = Number.isFinite(voteAverage) ? voteAverage : 0;
	const borderColor = getBorderColor(safeVote);

	return (
		<div
			className={`flex shrink-0 items-center justify-center w-8.5 h-8.5 rounded-full border-2 ${borderColor} text-xs cursor-default`}
		>
			{safeVote.toFixed(1)}
		</div>
	);
}
