interface Props {
	voteAverage: number;
}

function getBorderColor(vote: number): string {
	if (vote >= 0 && vote <= 3) return 'border-[#E90000]';
	if (vote > 3 && vote <= 5) return 'border-[#E97E00]';
	if (vote > 5 && vote <= 7) return 'border-[#E9D100]';
	return 'border-[#66E900]';
}

export default function DetailsVoteBadge({ voteAverage }: Props) {
	const safeVote = Number.isFinite(voteAverage) ? voteAverage : 0;
	const borderColor = getBorderColor(safeVote);

	return (
		<div
			className={`flex shrink-0 items-center justify-center w-10 h-10 rounded-full border-3 ${borderColor} text-xs font-bold cursor-default`}
		>
			{safeVote.toFixed(1)}
		</div>
	);
}
