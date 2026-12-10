'use client';

import Link from 'next/link';
import { Alert } from 'antd';
import { MdErrorOutline, MdHome, MdRefresh, MdWifiOff } from 'react-icons/md';

export default function Error({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	const isNetworkError =
		(typeof navigator !== 'undefined' && !navigator.onLine) ||
		/fetch failed|failed to fetch|network|enotfound|econnrefused/i.test(
			error.message,
		);

	return (
		<div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-4">
			<Alert
				className="mb-6 w-full max-w-lg"
				type="error"
				showIcon
				icon={
					isNetworkError ? (
						<MdWifiOff size={28} className="animate-pulse" />
					) : (
						<MdErrorOutline size={28} className="animate-pulse" />
					)
				}
				title={
					<span className="text-lg font-bold">
						{isNetworkError
							? 'No internet connection'
							: 'Something went wrong!'}
					</span>
				}
				description={
					<div className="flex flex-col gap-1">
						<p>
							{isNetworkError
								? 'Check your internet connection and try again.'
								: 'An unexpected error occurred while loading the page. Try refreshing the page or returning to the home page.'}
						</p>
						{error.message && (
							<p className="text-xs text-red-700/80 font-mono">
								Details: {error.message}
							</p>
						)}
					</div>
				}
			/>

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
