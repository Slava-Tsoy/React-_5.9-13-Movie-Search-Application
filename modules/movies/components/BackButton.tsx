'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { type SyntheticEvent } from 'react';
import { MdArrowBack } from 'react-icons/md';

export default function BackButton() {
	const router = useRouter();

	const handleBack = (e: SyntheticEvent<HTMLAnchorElement>) => {
		if (window.history.length > 1) {
			e.preventDefault();

			router.back();
		}
	};

	return (
		<Link
			href="/"
			onClick={handleBack}
			aria-label="Back to search"
			className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1677ff]/20 text-[#1677ff] border-[#1677ff] border-3 transition-colors hover:bg-[#1677ff] hover:text-white"
		>
			<MdArrowBack className="text-[20px]" />
		</Link>
	);
}
