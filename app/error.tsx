'use client';

import Link from 'next/link';
import { MdErrorOutline, MdHome, MdRefresh } from 'react-icons/md';

export default function Error({
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	return (
		<div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
			<div className="mb-4 rounded-full bg-red-100 p-4 text-red-600">
				<MdErrorOutline size={48} className="animate-pulse" />
			</div>
			<h2 className="mb-2 text-2xl font-bold text-gray-900">
				Something went wrong!
			</h2>
			<p className="mb-6 max-w-md text-gray-600">
				An unexpected error occurred while loading the page. Try
				refreshing the page or returning to the home page.
			</p>
			<div className="flex flex-wrap items-center justify-center gap-4">
				<button
					onClick={() => reset()}
					className="group flex items-center gap-2 rounded-lg bg-blue-600 cursor-pointer px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-blue-700 active:scale-95"
				>
					<MdRefresh
						size={20}
						className="transition-transform duration-300 group-hover:rotate-180"
					/>
					Try again
				</button>
				<Link
					href="/"
					className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 transition-all hover:bg-gray-50 active:scale-95"
				>
					<MdHome size={20} />
					Back to home page
				</Link>
			</div>
		</div>
	);
}
