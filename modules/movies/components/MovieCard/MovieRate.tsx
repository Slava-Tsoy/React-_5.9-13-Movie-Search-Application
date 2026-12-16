'use client';

import { useState } from 'react';
import { Rate, message } from 'antd';
import { useRouter } from 'next/navigation';
import { useGuestSession } from '../../providers/GuestSessionProvider';

interface Props {
	movieId: number;
	initialRating?: number;
	align?: string;
}

export default function MovieRate({
	movieId,
	initialRating = 0,
	align = '',
}: Props) {
	const { guestSessionId } = useGuestSession();
	const router = useRouter();
	const [rating, setRating] = useState<number>(initialRating);
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleRateChange = async (nextRating: number) => {
		if (!guestSessionId || isSubmitting) {
			return;
		}

		const previousRating = rating;

		setRating(nextRating);
		setIsSubmitting(true);

		try {
			const options = {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					movieId,
					rating: nextRating,
					guestSessionId,
				}),
			};
			const res = await fetch('/api/rate-movie', options);

			if (!res.ok) {
				throw new Error(`HTTP error: ${res.status}`);
			}

			router.refresh();
		} catch {
			setRating(previousRating);
			message.error('Failed to save rating. Check your connection.');
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<Rate
			count={10}
			allowHalf
			value={rating}
			disabled={isSubmitting}
			onChange={handleRateChange}
			className={`text-base! flex! flex-nowrap! ${align}`}
		/>
	);
}
