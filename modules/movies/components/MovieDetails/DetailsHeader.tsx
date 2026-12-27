import Link from 'next/link';
import { MdArrowBack } from 'react-icons/md';

interface Props {
	title: string;
	original_title: string;
}

export default function DetailsHeader({ title, original_title }: Props) {
	return (
		<>
			<div className="flex items-center justify-between gap-4 border-b border-gray-200 pb-4 md:pb-6">
				<div className="flex-1 overflow-x-auto text-nowrap">
					<h1 className="text-2xl font-medium text-black">{title}</h1>
					{original_title !== title && (
						<div className="text-sm text-gray-400">
							{original_title}
						</div>
					)}
				</div>
				<Link
					href="/"
					aria-label="Back to search"
					className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1677ff]/20 text-[#1677ff] border-[#1677ff] border-3 transition-colors hover:bg-[#1677ff] hover:text-white hover:border-[#1677ff]"
				>
					<MdArrowBack className="text-[20px]" />
				</Link>
			</div>
		</>
	);
}
