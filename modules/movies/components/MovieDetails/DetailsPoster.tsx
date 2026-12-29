'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Modal } from 'antd';
import { IMG_URL } from '../../api/config';

interface Props {
	poster_path: string | null;
	title: string;
}

export default function DetailsPoster({ poster_path, title }: Props) {
	const [isOpen, setIsOpen] = useState(false);
	const image_url = poster_path
		? `${IMG_URL + poster_path}`
		: '/no-poster.jpg';
	const BLUR_DATA_URL =
		'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMSIgaGVpZ2h0PSIxIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiNFNUU3RUIiLz48L3N2Zz4=';

	if (!poster_path) {
		return (
			<div className="relative mx-auto w-full aspect-2/3 min-[381px]:h-96 min-[381px]:w-64 min-[381px]:aspect-auto shrink-0 overflow-hidden rounded-md shadow-md md:mx-0 md:h-105 md:w-70">
				<Image
					fill
					sizes="(max-width: 768px) 60vw, 183px"
					className="object-cover"
					src={image_url}
					alt={title}
				/>
			</div>
		);
	}

	return (
		<>
			<div className="relative mx-auto w-full aspect-2/3 min-[381px]:h-96 min-[381px]:w-64 min-[381px]:aspect-auto shrink-0 overflow-hidden rounded-md shadow-md md:mx-0 md:h-105 md:w-70">
				<Image
					fill
					sizes="(max-width: 768px) 60vw, 183px"
					className="cursor-pointer object-cover transition-transform duration-300 hover:brightness-75"
					src={image_url}
					alt={title}
					placeholder="blur"
					blurDataURL={BLUR_DATA_URL}
					onClick={() => setIsOpen(true)}
				/>
			</div>
			<Modal
				open={isOpen}
				footer={null}
				onCancel={() => setIsOpen(false)}
				centered
				width="auto"
				className="outline-none! focus:outline-none! focus-visible:outline-none! **:outline-none! **:focus:outline-none! **:focus-visible:outline-none!"
				classNames={{
					body: 'p-0!',
					container: 'bg-transparent! shadow-none!',
					close: 'text-white! bg-black/50! rounded-full!',
				}}
			>
				<Image
					src={image_url}
					alt={title}
					width={400}
					height={600}
					placeholder="blur"
					blurDataURL={BLUR_DATA_URL}
					className="rounded-lg object-contain"
				/>
			</Modal>
		</>
	);
}
