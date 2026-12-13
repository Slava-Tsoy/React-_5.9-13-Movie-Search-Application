'use client';

import { Tabs } from 'antd';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';

interface Props {
	activeTab: 'search' | 'rated';
}

export default function MoviesTabs({ activeTab }: Props) {
	const items = [
		{ key: 'search', label: 'Search' },
		{ key: 'rated', label: 'Rated' },
	];
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();

	const handleTabChange = (key: string) => {
		const params = new URLSearchParams(searchParams.toString());

		if (key === 'rated') {
			params.set('tab', 'rated');
			params.delete('query');
		} else {
			params.delete('tab');
		}

		params.delete('page');

		const queryString = params.toString();
		router.push(queryString ? `${pathname}?${queryString}` : pathname);
	};

	return (
		<Tabs
			className="[&_.ant-tabs-nav::before]:border-none! [&_.ant-tabs-nav-list]:border-b [&_.ant-tabs-nav-list]:border-gray-200"
			centered
			activeKey={activeTab}
			onChange={handleTabChange}
			items={items}
		/>
	);
}
