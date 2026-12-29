'use client';

import { Pagination } from 'antd';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';

interface Props {
	currentPage: number;
	totalPages: number;
	totalResults?: number;
}

export default function MoviesPagination({
	currentPage,
	totalPages,
	totalResults,
}: Props) {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();
	const safeTotalPages = Math.min(totalPages, 500);
	const safeTotalResults = totalResults
		? Math.min(totalResults, 10000)
		: safeTotalPages * 20;

	if (safeTotalPages <= 1) {
		return null;
	}

	const handlePageChange = (page: number) => {
		const params = new URLSearchParams(searchParams.toString());

		if (page === 1) {
			params.delete('page');
		} else {
			params.set('page', String(page));
		}

		const queryString = params.toString();
		router.push(queryString ? `${pathname}?${queryString}` : pathname);
	};

	return (
		<Pagination
			align="center"
			current={currentPage}
			total={safeTotalResults}
			pageSize={20}
			showSizeChanger={false}
			onChange={handlePageChange}
		/>
	);
}
