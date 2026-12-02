import React from 'react';

export default function GenreList() {
	const items = ['Action', 'Drama'];

	const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
		event.preventDefault();
	};

	return (
		<ul className="text-xs flex gap-2">
			{items.map((e: string, key: number) => (
				<li key={key}>
					<a
						href="#"
						onClick={handleClick}
						className="block bg-[#FAFAFA] border border-[#D9D9D9] rounded-sm px-1 py-0.5"
					>
						{e}
					</a>
				</li>
			))}
		</ul>
	);
}
