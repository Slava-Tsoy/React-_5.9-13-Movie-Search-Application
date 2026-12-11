'use client';

import { Pagination } from 'antd';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';

interface Props {
	currentPage: number;
	totalPages: number;
	totalResults?: number;
}

export default function MoviesPagination({ currentPage, totalPages }: Props) {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();
	const safeTotalPages = Math.min(totalPages, 500);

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
			total={safeTotalPages}
			pageSize={20}
			showSizeChanger={false}
			onChange={handlePageChange}
		/>
	);
}
