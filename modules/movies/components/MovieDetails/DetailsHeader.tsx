import BackButton from '../BackButton';

interface Props {
	title: string;
	original_title: string;
}

export default function DetailsHeader({ title, original_title }: Props) {
	return (
		<div className="flex items-center justify-between gap-4">
			<div className="flex-1 overflow-x-auto text-nowrap">
				<h1 className="text-2xl font-medium text-black">{title}</h1>
				{original_title !== title && (
					<div className="text-sm text-gray-400">
						{original_title}
					</div>
				)}
			</div>
			<BackButton />
		</div>
	);
}
