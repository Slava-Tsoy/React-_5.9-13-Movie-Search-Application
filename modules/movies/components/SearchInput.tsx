'use client';

import { useEffect, useMemo, useState, type SyntheticEvent } from 'react';
import { Input } from 'antd';
import { debounce } from 'lodash';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';

interface Props {
	defaultValue?: string;
}

export default function SearchInput({ defaultValue = '' }: Props) {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();

	const [value, setValue] = useState(defaultValue);

	const debouncedSearch = useMemo(
		() =>
			debounce((nextValue: string) => {
				const params = new URLSearchParams(searchParams.toString());
				const trimmed = nextValue.trim();

				if (trimmed) {
					params.set('query', trimmed);
				} else {
					params.delete('query');
				}

				params.delete('page');

				const queryString = params.toString();
				router.replace(
					queryString ? `${pathname}?${queryString}` : pathname,
				);
			}, 500),
		[router, pathname, searchParams],
	);

	useEffect(() => {
		return () => {
			debouncedSearch.cancel();
		};
	}, [debouncedSearch]);

	const handleSearchChange = (e: SyntheticEvent<HTMLInputElement>) => {
		const nextValue = e.currentTarget.value;

		setValue(nextValue);
		debouncedSearch(nextValue);
	};

	return (
		<Input
			size="large"
			placeholder="Type to search..."
			value={value}
			onChange={handleSearchChange}
			allowClear
			className="outline-none! border! border-[#d9d9d9]! rounded-lg! hover:border-[#1677ff]!"
			classNames={{
				input: 'placeholder:text-[#bfbfbf]!',
			}}
		/>
	);
}
