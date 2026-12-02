import { MdRotateRight } from 'react-icons/md';

export default function Loading() {
	return (
		<div className="absolute top-0 right-0 bottom-0 left-0 z-1000 flex flex-col items-center justify-center bg-[rgba(255, 255, 255, 0.75)] backdrop-blur-xs cursor-default select-none">
			<MdRotateRight size={96} className="animate-spin" />
			<div className="text-4xl">Loading...</div>
		</div>
	);
}
